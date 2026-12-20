"""SQLite database initialization and automatic seeding from Maison Solène's 156-product catalog."""

from __future__ import annotations

import json
import os
import re
import sqlite3
from datetime import datetime
from pathlib import Path
from typing import Any

from auth import hash_password
from rag_engine import sync_rag_index

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
SCHEMA_PATH = BACKEND_DIR / "schema.sql"
CATALOG_TS_PATH = PROJECT_ROOT / "src" / "data" / "catalog521.ts"


def get_db_path() -> Path:
    override = os.environ.get("DATABASE_PATH")
    if override:
        p = Path(override)
        return p if p.is_absolute() else PROJECT_ROOT / p
    return BACKEND_DIR / "maison_solene.db"


def get_conn() -> sqlite3.Connection:
    db_path = get_db_path()
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(db_path))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def now_str() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def _parse_catalog_156() -> list[dict[str, Any]]:
    """Parse the authoritative 156 product tuples from src/data/catalog521.ts."""
    txt = CATALOG_TS_PATH.read_text(encoding="utf-8")
    start = txt.index("const RAW_521_TUPLES")
    arr_start = txt.index("= [", start) + 2
    arr_end = txt.index("\n];", arr_start) + 2
    raw_json = re.sub(r",(\s*[\]\}])", r"\1", txt[arr_start:arr_end])
    rows = json.loads(raw_json)
    products: list[dict[str, Any]] = []
    for idx, r in enumerate(rows):
        pid, slot_no, title, collection, price, orig, dept, sub, _sz, variants, cert, style, badge = r
        sku = f"MS-{dept[:3].upper()}-{1001 + idx}"
        color_key, image = variants[0]
        stock = 4 + ((int(slot_no) * 17 + idx * 13 + int(price)) % 42)
        products.append(
            {
                "id": pid,
                "sku": sku,
                "slot_number": int(slot_no),
                "title": title,
                "collection": collection,
                "department": dept,
                "subcategory": sub,
                "price": float(price),
                "original_price": float(orig or 0),
                "stock": stock,
                "active": 1,
                "color_key": color_key,
                "image": image,
                "material_cert": cert,
                "style_tag": style,
                "badge": badge or "",
            }
        )
    return products


def init_and_seed_db() -> None:
    conn = get_conn()
    try:
        conn.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))

        # 1. Seed default Admin & Customer accounts if empty
        if conn.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 0:
            ts = now_str()
            conn.executemany(
                "INSERT INTO users (email, full_name, password_hash, role, city, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                [
                    ("admin@maisonsolene.com", "Maison Solène Super Admin", hash_password("Admin@2026"), "admin", "TP. Hồ Chí Minh", ts),
                    ("cskh@maisonsolene.com", "Lan Anh — CSKH", hash_password("Staff@2026"), "staff", "Hà Nội", ts),
                    ("guest@maisonsolene.com", "Claire Laurent", hash_password("Client@2026"), "customer", "TP. Hồ Chí Minh", ts),
                ],
            )

        # 2. Seed all 156 real products if empty
        if conn.execute("SELECT COUNT(*) FROM products").fetchone()[0] == 0:
            products = _parse_catalog_156()
            conn.executemany(
                """
                INSERT INTO products (
                  id, sku, slot_number, title, collection, department, subcategory,
                  price, original_price, stock, active, color_key, image,
                  material_cert, style_tag, badge
                ) VALUES (
                  :id, :sku, :slot_number, :title, :collection, :department, :subcategory,
                  :price, :original_price, :stock, :active, :color_key, :image,
                  :material_cert, :style_tag, :badge
                )
                """,
                products,
            )

        # 3. Seed realistic multi-payment orders if empty
        if conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 0:
            seed_orders = [
                (
                    "#MS-2026-1042", "Nguyễn Minh Anh", "minhanh.nguyen@gmail.com", "TP. Hồ Chí Minh",
                    "shipping", "vietqr", "Chuyển Khoản Ngân Hàng / VietQR", 1,
                    "Chuyển Phát Nhanh 2 Ngày", 20, 1378, 1398, "Mobile", "2026-12-19 20:15",
                    [
                        ("women-slot-01", "MS-WOM-1001", "Cable-Knit Wool-Cashmere V-Neck Sweater", "women", 228, "S", "Cream Ivory", 1, "/images/studio/01_women_sweater.jpg"),
                        ("women-slot-06", "MS-WOM-1006", "Solène Turn-Lock Grained Calfskin Handbag", "women", 1150, "One Size", "Saddle Cognac", 1, "/images/brand/accessory-handbag-clasp.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1041", "Trần Hoàng Nam", "hoangnam.tran@outlook.com", "Hà Nội",
                    "packing", "ewallet", "Ví điện tử (VNPay)", 1,
                    "Giao Hàng Tiêu Chuẩn", 0, 1957, 1957, "Mobile", "2026-12-19 18:40",
                    [
                        ("men-slot-03", "MS-MEN-1054", "Custom Slim Fit Stretch Mesh Polo Shirt", "men", 162, "M", "Midnight Navy", 1, "/images/studio/03_men_polo.jpg"),
                        ("men-slot-26", "MS-MEN-1077", "Obsidian Satin-Lapel Black-Tie Tuxedo Jacket", "men", 1795, "L", "Obsidian", 1, "/images/studio/23_men_suit__obsidian.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1040", "Lê Thảo Vy", "thaovy.le@gmail.com", "Đà Nẵng",
                    "completed", "cod", "Thanh Toán Khi Nhận Hàng (COD)", 1,
                    "Giao Hàng Tiêu Chuẩn", 0, 695, 695, "Desktop", "2026-12-19 14:22",
                    [
                        ("women-slot-24", "MS-WOM-1024", "Midnight Navy Double-Breasted Herringbone Wool Blazer", "women", 695, "M", "Midnight Navy", 1, "/images/studio/13_women_blazer__navy.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1039", "Claire Dubois", "claire.dubois@paris.fr", "Paris",
                    "completed", "express", "Apple Pay", 1,
                    "Next-Day Air Delivery", 35, 1495, 1530, "Mobile", "2026-12-18 22:10",
                    [
                        ("men-slot-14", "MS-MEN-1065", "Midnight Navy Double-Breasted Wool-Cashmere Overcoat", "men", 1495, "L", "Midnight Navy", 1, "/images/studio/20_men_overcoat__navy.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1038", "Phạm Quốc Bảo", "quocbao.pham@gmail.com", "TP. Hồ Chí Minh",
                    "pending", "card", "Thẻ Tín Dụng / Ghi Nợ", 1,
                    "Giao Hàng Tiêu Chuẩn", 0, 820, 820, "Desktop", "2026-12-18 16:05",
                    [
                        ("home-slot-01", "MS-HOM-1112", "Herringbone Cashmere Monogram Throw Blanket", "home", 495, "Queen", "Cream Ivory", 1, "/images/catalog/home-throws-3965534.jpg"),
                        ("gifts-slot-01", "MS-GIF-1126", "Silk Twill Scarf & Signature Navy Gift Box Suite", "gifts", 325, "One Size", "Cream Ivory", 1, "/images/studio/41_gift_scarf_box.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1037", "Vũ Khánh Linh", "khanhlinh.vu@gmail.com", "Hải Phòng",
                    "completed", "ewallet", "Ví điện tử (MoMo)", 1,
                    "Giao Hàng Tiêu Chuẩn", 0, 340, 340, "Mobile", "2026-12-17 11:30",
                    [
                        ("kids-baby-slot-14", "MS-KID-1106", "Kids Midnight Navy Corduroy-Collar Barn Jacket", "kids-baby", 195, "6", "Midnight Navy", 1, "/images/studio/30_kids_outerwear__navy.jpg"),
                        ("kids-baby-slot-08", "MS-KID-1100", "Girls Midnight Navy Cable-Knit Peplum Sweater Dress", "kids-baby", 145, "6", "Midnight Navy", 1, "/images/studio/29_kids_girls_dress__navy.jpg"),
                    ],
                ),
                (
                    "#MS-2026-1036", "Marcus Holloway", "m.holloway@london.co.uk", "London",
                    "returned", "express", "PayPal", 1,
                    "Standard Shipping", 0, 595, 595, "Desktop", "2026-12-16 19:12",
                    [
                        ("women-slot-46", "MS-WOM-1046", "Obsidian Burnished Calfskin Chelsea Ankle Boot", "women", 595, "US 7", "Obsidian", 1, "/images/studio/18_women_boot.jpg"),
                    ],
                ),
            ]
            for o in seed_orders:
                conn.execute(
                    """
                    INSERT INTO orders (
                      id, customer_name, customer_email, city, status,
                      payment_category, payment_label, paid, delivery_method,
                      delivery_cost, subtotal, total, device, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    o[:14],
                )
                for it in o[14]:
                    conn.execute(
                        """
                        INSERT INTO order_items (
                          order_id, slot_id, sku, title, department, price, size, color_label, quantity, image
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (o[0], *it),
                    )

        # 4. Seed AI conversations & messages
        if conn.execute("SELECT COUNT(*) FROM ai_conversations").fetchone()[0] == 0:
            convs = [
                (
                    "conv-live-guest", "Khách Truy Cập Hiện Tại", "guest@maisonsolene.com", "product-styling", "ai-resolved", "Vừa xong",
                    [
                        ("m-welcome", "ai", "Chào mừng đến với Maison Solène AI Concierge (Backend kết nối CSDL 156 sản phẩm). Bạn có thể hỏi chọn size (VD: \"1m72 68kg\"), tìm sản phẩm theo ngân sách, tra cứu đơn #MS-2026-1042 hoặc hỏi chính sách thanh toán.", None, "22:00"),
                    ],
                ),
                (
                    "conv-102", "Nguyễn Minh Anh", "minhanh.nguyen@gmail.com", "complaint", "needs-human", "12 phút trước",
                    [
                        ("m-102-1", "customer", "Đơn #MS-2026-1042 của mình muốn nhờ thêu thêm chữ viết tắt M.A lên hộp quà trước khi giao có kịp không?", None, "22:15"),
                        ("m-102-2", "ai", "Đơn #MS-2026-1042 đang ở trạng thái Đang giao hàng. Tôi đã chuyển hội thoại sang nhân viên CSKH xác nhận trực tiếp từ bộ phận Atelier.", None, "22:15"),
                    ],
                ),
                (
                    "conv-103", "Đỗ Gia Huy", "giahuy.do@gmail.com", "size-advice", "ai-resolved", "38 phút trước",
                    [
                        ("m-103-1", "customer", "Mình cao 1m75 nặng 71kg mặc áo sơ mi Oxford nam size nào đẹp?", None, "21:48"),
                        ("m-103-2", "ai", "Với chiều cao 1m75 và cân nặng 71kg, cỡ L (ngực 102 cm) là lựa chọn chuẩn Classic Fit nhất. Nếu thích ôm gọn kiểu Tailored, bạn có thể chọn cỡ M.", None, "21:48"),
                    ],
                ),
                (
                    "conv-104", "Trần Ngọc Diệp", "ngocdiep.tran@gmail.com", "policy-payment", "needs-human", "1 giờ trước",
                    [
                        ("m-104-1", "customer", "Mình cần đặt 8 hộp quà khăn lụa cho đối tác doanh nghiệp xuất hóa đơn VAT, shop hỗ trợ không?", None, "21:20"),
                        ("m-104-2", "ai", "Maison Solène hỗ trợ quà tặng doanh nghiệp kèm hộp xanh Navy ép kim MS và xuất hóa đơn VAT. Tôi đã gắn cờ chuyển chuyên viên CSKH liên hệ ngay.", None, "21:20"),
                    ],
                ),
            ]
            for cid, cname, cemail, intent, status, upd, msgs in convs:
                conn.execute(
                    "INSERT INTO ai_conversations VALUES (?, ?, ?, ?, ?, ?)",
                    (cid, cname, cemail, intent, status, upd),
                )
                for mid, sender, text, sug, ts in msgs:
                    conn.execute(
                        "INSERT INTO ai_messages VALUES (?, ?, ?, ?, ?, ?)",
                        (mid, cid, sender, text, sug, ts),
                    )

        # 5. Seed AI Knowledge Base (RAG)
        if conn.execute("SELECT COUNT(*) FROM ai_knowledge_rules").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO ai_knowledge_rules VALUES (?, ?, ?, ?, ?, ?)",
                [
                    ("kb-1", "Complimentary Shipping & Signature Navy Gift Box", "Miễn Phí Giao Hàng & Hộp Quà Xanh Navy",
                     "Standard shipping (3-5 business days) is complimentary on all orders. Express 2-day is $20, Next-Day Air is $35. Every order includes our signature foil-stamped navy gift box.",
                     "Miễn phí giao hàng tiêu chuẩn (3–5 ngày) cho mọi đơn hàng. Chuyển phát nhanh 2 ngày $20, Hỏa tốc $35. Mọi đơn đều kèm hộp quà xanh Navy ép kim logo MS.", 1),
                    ("kb-2", "30-Day Complimentary Returns & Exchanges", "Đổi Trả Miễn Phí Trong 30 Ngày",
                     "Unworn items with original woven tags may be exchanged or returned free within 30 days. Size exchanges are prioritized within 24 hours.",
                     "Sản phẩm còn nguyên mác được đổi trả miễn phí trong 30 ngày. Hỗ trợ đổi size ưu tiên trong vòng 24 giờ.", 1),
                    ("kb-3", "Supported Payment Methods & Member Promo", "Phương Thức Thanh Toán & Mã Ưu Đãi Thành Viên",
                     "We accept Credit/Debit Card, COD (no extra fee), Bank Transfer / VietQR (Vietcombank), MoMo/VNPay/ZaloPay, and Apple Pay/PayPal. Use code SOLENE10 for 10% off.",
                     "Hỗ trợ 5 phương thức: Thẻ tín dụng/ghi nợ, COD miễn phí, Chuyển khoản/VietQR (Vietcombank), Ví điện tử (MoMo/VNPay/ZaloPay) và Apple Pay/PayPal. Nhập mã SOLENE10 giảm 10%.", 1),
                    ("kb-4", "Height & Weight Smart Sizing Calibration", "Quy Tắc Tư Vấn Size Theo Chiều Cao & Cân Nặng",
                     "XS (<55kg), S (55-62kg), M (63-70kg), L (71-79kg), XL (80-88kg), XXL (>88kg). Structured blazers & Chelsea boots run slightly snug—suggest sizing up for relaxed fit.",
                     "XS (<55kg), S (55–62kg), M (63–70kg), L (71–79kg), XL (80–88kg), XXL (>88kg). Riêng áo Blazer và bốt Chelsea phom ôm nhẹ, nên gợi ý tăng 0.5–1 cỡ nếu thích thoải mái.", 1),
                ],
            )

        # 6. Seed Promo Codes, Abandoned Carts, Reviews, Appointments, Audit Logs
        if conn.execute("SELECT COUNT(*) FROM promo_codes").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO promo_codes VALUES (?, ?, ?, ?, ?, ?)",
                [
                    ("SOLENE10", 10, 48, 500, "2027-03-31", 1),
                    ("VIPATELIER15", 15, 19, 100, "2027-01-31", 1),
                    ("WELCOME5", 5, 84, 1000, "2027-06-30", 0),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM abandoned_carts").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO abandoned_carts VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    ("ab-01", "Hoàng Gia Khánh", "giakhanh.h@gmail.com", "Mobile", "Midnight Navy Brushed Cotton Oxford Shirt (M) + Cognac Belt Set", 457, "35 phút trước", "Paused at payment step — may prefer VietQR/COD", "Dừng ở bước thanh toán — có thể cần nhắc hỗ trợ VietQR/COD", 0),
                    ("ab-02", "Ngô Phương Thảo", "phuongthao.ngo@icloud.com", "Mobile", "Heritage Double-Breasted Gabardine Trench Coat (S)", 895, "2 giờ trước", "Checked Size Chart 3 times — uncertain between XS and S", "Mở Bảng Kích Cỡ 3 lần — phân vân giữa cỡ XS và S", 0),
                    ("ab-03", "Bùi Thanh Tùng", "thanhtung.bui@gmail.com", "Desktop", "Burnished Chestnut Calfskin MS Penny Loafer (US 9)", 465, "5 giờ trước", "Price sensitivity — high conversion chance with SOLENE10", "Cân nhắc mức giá — tỷ lệ chốt cao nếu gửi mã SOLENE10", 1),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM reviews").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO reviews VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    ("rev-1", "women-slot-01", "Cable-Knit Wool-Cashmere V-Neck Sweater", "Claire D.", 5, "Chất len cashmere mềm mượt, logo MS thêu chỉ vàng champagne cực kỳ tinh tế.", "2026-12-18", "approved"),
                    ("rev-2", "men-slot-18", "Midnight Navy Brushed Cotton Oxford Shirt", "Hoàng Nam", 5, "Áo đứng phom, vải dày dặn, đóng hộp xanh navy giao rất chỉn chu.", "2026-12-19", "pending"),
                    ("rev-3", "women-slot-46", "Obsidian Burnished Calfskin Chelsea Ankle Boot", "Thảo Vy", 4, "Da đẹp sang nhưng mũi hơi ôm, mọi người nên tăng 1 size đi sẽ êm hơn.", "2026-12-17", "approved"),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM appointments").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO appointments VALUES (?, ?, ?, ?, ?, ?, ?)",
                [
                    ("apt-01", "Nguyễn Minh Anh", "Paris — Rue Saint-Honoré", "2026-12-22 · 14:30", "Private Winter Tailoring Fitting", "Thử đồ May Đo Mùa Đông riêng tư", "confirmed"),
                    ("apt-02", "Trần Hoàng Nam", "New York — Madison Avenue", "2026-12-23 · 10:00", "Black-Tie Tuxedo Consultation", "Tư vấn đo vest Tuxedo dạ tiệc", "pending"),
                    ("apt-03", "Lê Thảo Vy", "Tokyo — Ginza Flagship", "2026-12-24 · 16:00", "Corporate Gift Box Curation", "Chọn bộ hộp quà doanh nghiệp", "confirmed"),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM audit_logs").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO audit_logs VALUES (?, ?, ?, ?, ?)",
                [
                    ("log-1", "Backend System", "Khởi tạo CSDL SQLite & đồng bộ 156 sản phẩm Maison Solène", "maison_solene.db", now_str()),
                    ("log-2", "Admin (Super Admin)", "Kích hoạt 5 phương thức thanh toán (COD, VietQR, MoMo/VNPay, Apple Pay)", "Cấu hình Thanh Toán", "2026-12-19 22:07"),
                    ("log-3", "AI Analytics Engine", "Cập nhật cảnh báo phom mũi ôm cho Chelsea Ankle Boot", "women-slot-46", "2026-12-19 20:45"),
                ],
            )

        conn.commit()
        # Synchronize Hybrid Vector + SQL RAG index in SQLite
        sync_rag_index(conn, force_rebuild=False, use_remote=True)
    finally:
        conn.close()
