"""End-to-end unit & integration tests for Maison Solène FastAPI Backend (stdlib unittest)."""

from __future__ import annotations

import os
import sys
import tempfile
import unittest
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))


class MaisonSoleneBackendTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.TemporaryDirectory()
        self.db_file = Path(self._tmp.name) / "test_maison_solene.db"
        os.environ["DATABASE_PATH"] = str(self.db_file)
        os.environ.pop("GEMINI_API_KEY", None)

        import database
        import main

        self.database = database
        self.main = main
        database.init_and_seed_db()

    def tearDown(self) -> None:
        self._tmp.cleanup()

    def test_01_seed_156_products_and_health(self) -> None:
        health = self.main.health_check()
        self.assertEqual(health["status"], "ok")
        self.assertEqual(health["productCount"], 156)
        self.assertEqual(health["dbEngine"], "SQLite")

        prods = self.main.list_products(department="women", q=None, low_stock=False)
        self.assertEqual(prods["count"], 51)

    def test_02_jwt_auth_register_login_and_me(self) -> None:
        reg = self.main.auth_register(
            self.main.RegisterRequest(
                email="tester@maisonsolene.com",
                fullName="Nguyễn Văn Test",
                password="Secret@2026",
                city="Hà Nội",
            )
        )
        self.assertTrue(reg["token"])
        self.assertEqual(reg["user"]["role"], "customer")

        login = self.main.auth_login(
            self.main.LoginRequest(email="admin@maisonsolene.com", password="Admin@2026")
        )
        self.assertEqual(login["user"]["role"], "admin")

        me = self.main.auth_me(authorization=f"Bearer {login['token']}")
        self.assertEqual(me["user"]["email"], "admin@maisonsolene.com")

    def test_03_create_order_decrements_stock_and_updates_sql_analytics(self) -> None:
        before = self.main.admin_analytics()
        before_rev = before["kpis"]["totalRevenue"]
        before_prod = next(
            p for p in self.main.list_products(department="women", q=None, low_stock=False)["items"]
            if p["id"] == "women-slot-01"
        )

        created = self.main.create_order(
            self.main.CreateOrderRequest(
                customerName="Phạm Thùy Linh",
                customerEmail="thuylinh@example.com",
                city="TP. Hồ Chí Minh",
                paymentCategory="vietqr",
                paymentLabel="Chuyển Khoản Ngân Hàng / VietQR",
                deliveryMethod="Standard Shipping",
                deliveryCost=0,
                device="Mobile",
                items=[
                    self.main.OrderItemPayload(
                        slotId="women-slot-01",
                        sku=before_prod["sku"],
                        title=before_prod["title"],
                        department="women",
                        price=before_prod["price"],
                        size="S",
                        colorLabel="Cream Ivory",
                        quantity=2,
                        image=before_prod["image"],
                    )
                ],
            )
        )
        order_id = created["order"]["id"]
        self.assertTrue(order_id.startswith("#MS-2026-"))

        after_prod = next(
            p for p in self.main.list_products(department="women", q=None, low_stock=False)["items"]
            if p["id"] == "women-slot-01"
        )
        self.assertEqual(after_prod["stock"], before_prod["stock"] - 2)

        after = self.main.admin_analytics()
        self.assertAlmostEqual(after["kpis"]["totalRevenue"], before_rev + before_prod["price"] * 2, places=2)

        upd = self.main.patch_order_status_body(
            self.main.OrderStatusPatchRequest(orderId=order_id, status="completed")
        )
        self.assertEqual(upd["status"], "completed")
        self.assertTrue(upd["paid"])

    def test_04_product_patch_and_promo_lifecycle(self) -> None:
        patched = self.main.patch_product(
            "women-slot-01",
            self.main.ProductPatchRequest(price=250.0, stock=5, active=True),
        )
        self.assertEqual(patched["price"], 250.0)
        self.assertEqual(patched["stock"], 5)

        self.main.create_promo(self.main.PromoCreateRequest(code="TET20", discountPct=20, maxUses=200))
        val = self.main.validate_promo(code="tet20")
        self.assertTrue(val["valid"])
        self.assertEqual(val["discountPct"], 20)

        toggled = self.main.toggle_promo("TET20")
        self.assertFalse(toggled["active"])
        val_after = self.main.validate_promo(code="TET20")
        self.assertFalse(val_after["valid"])

    def test_05_ai_customer_care_sizing_order_handoff_and_copilot(self) -> None:
        # Sizing + real SQL catalog suggestions
        r1 = self.main.ai_customer_chat(
            self.main.AiChatRequest(message="Mình cao 1m72 nặng 68kg mặc áo polo nam size nào?", language="vi")
        )
        self.assertEqual(r1["intent"], "size-advice")
        self.assertIn("**M**", r1["reply"])
        self.assertGreaterEqual(len(r1["suggestions"]), 1)

        # Live SQL order lookup
        r2 = self.main.ai_customer_chat(
            self.main.AiChatRequest(message="Kiểm tra giúp mình đơn #MS-2026-1042", language="vi")
        )
        self.assertEqual(r2["intent"], "order-tracking")
        self.assertIn("#MS-2026-1042", r2["reply"])

        # Escalation to human CSKH + Admin reply
        r3 = self.main.ai_customer_chat(
            self.main.AiChatRequest(message="Tôi muốn gặp nhân viên CSKH hỗ trợ xuất hóa đơn VAT", language="vi")
        )
        self.assertTrue(r3["escalate"])
        self.assertEqual(r3["conversation"]["status"], "needs-human")

        replied = self.main.admin_agent_reply(
            "conv-live-guest",
            self.main.AgentReplyRequest(text="Chào bạn, Lan Anh CSKH đã tiếp nhận yêu cầu xuất hóa đơn VAT."),
        )
        self.assertEqual(replied["conversation"]["status"], "human-replied")

        # AI Business Intelligence Copilot (overview + low-stock queries)
        cop_rev = self.main.ai_business_copilot(
            self.main.AiCopilotRequest(question="Tóm tắt tình hình doanh thu và hiệu suất hôm nay", language="vi")
        )
        self.assertIn("SQLite", cop_rev["answer"])
        self.assertGreater(cop_rev["kpis"]["totalRevenue"], 0)

        cop_stock = self.main.ai_business_copilot(
            self.main.AiCopilotRequest(question="Sản phẩm nào sắp hết tồn kho cần nhập thêm?", language="vi")
        )
        self.assertIn("SKU", cop_stock["answer"])

    def test_06_bootstrap_returns_complete_synced_state(self) -> None:
        boot = self.main.admin_bootstrap()
        self.assertEqual(boot["backendStatus"]["productCount"], 156)
        self.assertEqual(len(boot["productOverrides"]), 156)
        self.assertEqual(len(boot["existingProductIds"]), 156)
        self.assertGreaterEqual(len(boot["orders"]), 7)
        self.assertGreaterEqual(len(boot["knowledgeRules"]), 4)
        self.assertGreaterEqual(len(boot["promoCodes"]), 3)

    def test_07_product_create_delete_reviews_appointments_and_promo_order(self) -> None:
        # Create custom product
        created_p = self.main.create_product(
            self.main.ProductCreateRequest(
                title="Atelier Silk Evening Cape",
                department="women",
                subcategory="Coats & Jackets",
                price=1290.0,
                stock=10,
            )
        )
        pid = created_p["product"]["id"]
        self.assertTrue(pid.startswith("custom-women-"))
        self.assertEqual(self.main.health_check()["productCount"], 157)

        # Delete custom product
        deleted = self.main.delete_product(pid)
        self.assertTrue(deleted["deleted"])
        self.assertEqual(self.main.health_check()["productCount"], 156)

        # Submit customer review -> pending
        rev = self.main.create_review(
            self.main.ReviewCreateRequest(
                slotId="women-slot-01",
                productTitle="Cable-Knit Wool-Cashmere V-Neck Sweater",
                author="Trần Minh Quân",
                rating=5,
                comment="Chất len cực kỳ mềm và đứng dáng!",
            )
        )
        self.assertEqual(rev["review"]["status"], "pending")

        # Book Boutique appointment -> pending
        apt = self.main.create_appointment(
            self.main.AppointmentCreateRequest(
                customerName="Lê Ngọc Ánh",
                boutique="Paris — Rue Saint-Honoré",
                date="2026-12-28 · 15:00",
                serviceEn="Private Styling Session",
                serviceVi="Tư vấn phối đồ riêng tư",
            )
        )
        self.assertEqual(apt["appointment"]["status"], "pending")

        # Order with promoCode increments promo usage and subtracts discount
        order_res = self.main.create_order(
            self.main.CreateOrderRequest(
                customerName="Promo Tester",
                customerEmail="promo@test.com",
                city="Hà Nội",
                paymentCategory="vietqr",
                paymentLabel="VietQR",
                deliveryMethod="Standard Shipping",
                deliveryCost=0,
                promoCode="SOLENE10",
                discountAmount=22.8,
                items=[
                    self.main.OrderItemPayload(
                        slotId="women-slot-01",
                        sku="MS-WOM-1001",
                        title="Sweater",
                        department="women",
                        price=228.0,
                        size="S",
                        colorLabel="Cream Ivory",
                        quantity=1,
                        image="/images/studio/01_women_sweater.jpg",
                    )
                ],
            )
        )
        self.assertAlmostEqual(order_res["order"]["total"], 205.2, places=2)
        solene = next(p for p in self.main.list_promos()["promos"] if p["code"] == "SOLENE10")
        self.assertEqual(solene["usageCount"], 49)

    def test_08_ai_outfit_stylist_pairs_distinct_complementary_roles(self) -> None:
        res = self.main.ai_customer_chat(
            self.main.AiChatRequest(message="Phối đồ với áo polo nam xanh navy", language="vi")
        )
        self.assertEqual(res["intent"], "product-styling")
        self.assertEqual(len(res["suggestions"]), 3)
        roles = [s["departmentLabel"] for s in res["suggestions"]]
        # Must pair 3 distinct non-top roles (e.g. Quần, Áo khoác, Giày) and display VNĐ prices
        self.assertEqual(len(set(roles)), 3)
        self.assertTrue(all("VNĐ" in s["priceDisplay"] for s in res["suggestions"]))
        self.assertNotIn("ÁO / LỚP NỀN", roles)

    def test_09_ai_conversations_polling_pdp_context_and_live_funnel(self) -> None:
        # Context-aware PDP outfit styling pins the viewed garment as anchor
        pdp_res = self.main.ai_customer_chat(
            self.main.AiChatRequest(
                message="Phối đồ hoàn hảo với sản phẩm này",
                language="vi",
                currentSlotId="women-slot-01",
            )
        )
        self.assertEqual(pdp_res["intent"], "product-styling")
        self.assertEqual(len(pdp_res["suggestions"]), 3)
        self.assertNotIn("women-slot-01", [s["slotId"] for s in pdp_res["suggestions"]])

        # Polling endpoint returns updated conversations list
        convs = self.main.list_ai_conversations()
        self.assertIn("conversations", convs)
        self.assertTrue(any(c["id"] == "conv-live-guest" for c in convs["conversations"]))

        # Live SQLite analytics computes conversionRate & funnel from events
        self.main.track_event(self.main.AnalyticsEventRequest(eventType="view_item", slotId="women-slot-01"))
        analytics = self.main.admin_analytics()
        self.assertGreater(analytics["funnel"]["views"], 1240)
        self.assertIn("conversionRate", analytics["kpis"])
        self.assertGreater(analytics["kpis"]["conversionRate"], 0)

    def test_10_hybrid_vector_rag_index_semantic_search_and_reindex(self) -> None:
        status = self.main.rag_status()
        self.assertGreaterEqual(status["productVectors"], 156)
        self.assertGreaterEqual(status["knowledgeVectors"], 4)
        self.assertEqual(status["dimensions"], 256)

        # Open-ended Vietnamese winter/cold weather query retrieves sweaters/jackets via Hybrid Vector RAG
        sem_res = self.main.ai_customer_chat(
            self.main.AiChatRequest(message="tìm áo giữ ấm đi Đà Lạt trời se lạnh", language="vi")
        )
        self.assertEqual(len(sem_res["suggestions"]), 3)
        self.assertTrue(len(sem_res.get("ragSources", [])) > 0)
        top_titles = " ".join(s["title"].lower() for s in sem_res["suggestions"])
        self.assertTrue(
            any(w in top_titles for w in ("sweater", "cashmere", "coat", "jacket", "trench", "blazer", "cardigan", "scarf")),
            f"Expected warm winter garments for Da Lat query, got: {top_titles}",
        )

        # Copilot returns Hybrid RAG sources alongside SQL KPIs
        cop = self.main.ai_business_copilot(
            self.main.AiCopilotRequest(question="Chính sách đổi trả và tồn kho cashmere?", language="vi")
        )
        self.assertIn("ragSources", cop)
        self.assertTrue(len(cop["ragSources"]) > 0)

        # Re-index endpoint rebuilds vectors cleanly
        reindexed = self.main.rag_reindex()
        self.assertEqual(reindexed["totalVectors"], status["totalVectors"])
        self.assertEqual(reindexed["reindexedCount"], status["totalVectors"])

        # Product PATCH also updates title and image cleanly
        patched = self.main.patch_product(
            "women-slot-01",
            self.main.ProductPatchRequest(title="Atelier Cashmere V-Neck Updated", stock=5),
        )
        self.assertEqual(patched["title"], "Atelier Cashmere V-Neck Updated")
        self.assertEqual(patched["stock"], 5)


if __name__ == "__main__":
    unittest.main()
