"""AI Customer Care Concierge & AI Business Copilot powered by Google Gemini 3.5 Flash Lite + Hybrid Vector/SQL RAG."""

from __future__ import annotations

import json
import os
import re
import sqlite3
import urllib.error
import urllib.request
from typing import Any, Optional

from analytics_service import compute_business_analytics
from rag_engine import retrieve_knowledge_rules, retrieve_products_hybrid

USD_TO_VND_RATE = 26000


def _fmt_price(amount: float, is_vi: bool) -> str:
    if is_vi:
        vnd = round(float(amount) * USD_TO_VND_RATE)
        return f"{vnd:,}".replace(",", ".") + " VNĐ"
    return f"${float(amount):,.2f}"


def is_gemini_configured() -> bool:
    return bool(os.environ.get("GEMINI_API_KEY", "").strip())


def _gemini_model() -> str:
    return os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"


def _call_gemini_rest(system_prompt: str, user_prompt: str, temperature: float = 0.4) -> Optional[str]:
    """Call Google Gemini REST API using stdlib urllib (zero extra dependencies)."""
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None
    primary = _gemini_model()
    candidates_models = list(dict.fromkeys([primary, "gemini-3.5-flash-lite", "gemini-flash-latest"]))
    payload = {
        "system_instruction": {"parts": [{"text": system_prompt}]},
        "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
        "generationConfig": {"temperature": temperature, "maxOutputTokens": 450},
    }
    encoded = json.dumps(payload).encode("utf-8")
    for model in candidates_models:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        req = urllib.request.Request(
            url,
            data=encoded,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=14) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            candidates = data.get("candidates") or []
            if not candidates:
                continue
            parts = candidates[0].get("content", {}).get("parts") or []
            text = "".join(p.get("text", "") for p in parts).strip()
            if text:
                return text
        except (urllib.error.URLError, TimeoutError, ValueError, KeyError):
            continue
    return None


def _suggest_size(text: str) -> Optional[tuple[str, str, str]]:
    """Extract height/weight from Vietnamese or English query and suggest Maison Solène size."""
    m_kg = re.search(r"(\d{2,3})\s*(?:kg|kilo|ký)", text, re.IGNORECASE)
    m_cm = re.search(r"1[mM](\d{2})|(1\d{2})\s*cm", text)
    if not m_kg and not m_cm:
        return None
    weight = int(m_kg.group(1)) if m_kg else 66
    if m_cm:
        height = int("1" + m_cm.group(1)) if m_cm.group(1) else int(m_cm.group(2))
    else:
        height = 170

    if weight < 55:
        sz = "XS"
    elif weight <= 62:
        sz = "S"
    elif weight <= 70:
        sz = "M"
    elif weight <= 79:
        sz = "L"
    elif weight <= 88:
        sz = "XL"
    else:
        sz = "XXL"
    return sz, f"{height}cm", f"{weight}kg"


def _search_catalog(conn: sqlite3.Connection, query: str, limit: int = 3, is_vi: bool = False) -> list[dict[str, Any]]:
    """Find matching active Maison Solène products from SQLite using department/category/budget cues."""
    q = query.lower()
    dept: Optional[str] = None
    if any(k in q for k in ("nữ", "women", "váy", "đầm", "túi", "handbag", "trench", "dress")):
        dept = "women"
    elif any(k in q for k in ("nam", "men", "vest", "tuxedo", "oxford", "loafer", "polo", "suit")):
        dept = "men"
    elif any(k in q for k in ("trẻ em", "bé", "kids", "baby")):
        dept = "kids-baby"
    elif any(k in q for k in ("nội thất", "home", "chăn", "nến", "candle", "throw")):
        dept = "home"
    elif any(k in q for k in ("quà", "gift", "tặng", "hộp")):
        dept = "gifts"
    elif any(k in q for k in ("sale", "ưu đãi", "giảm giá")):
        dept = "sale"

    max_price: Optional[float] = None
    m_vnd = re.search(r"(?:dưới|under|<=|<|tầm|khoảng)\s*(\d+(?:[.,]\d+)?)\s*(?:triệu|tr\b)", q)
    if m_vnd:
        max_price = (float(m_vnd.group(1).replace(",", ".")) * 1_000_000) / USD_TO_VND_RATE
    else:
        m_budget = re.search(r"(?:dưới|under|<=|<|tầm|khoảng)\s*\$?\s*(\d{2,4})", q)
        if m_budget:
            max_price = float(m_budget.group(1))

    # Hybrid Vector + SQL Retrieval: filter by strict SQL dept/price constraints, then rank by Cosine Similarity + Lexical Fusion
    hybrid_hits = retrieve_products_hybrid(
        conn,
        query,
        limit=limit,
        dept_filter=dept,
        max_price=max_price,
    )
    if not hybrid_hits and (dept or max_price is not None):
        hybrid_hits = retrieve_products_hybrid(conn, query, limit=limit, dept_filter=dept, max_price=None)

    dept_labels = {
        "women": "Women",
        "men": "Men",
        "kids-baby": "Kids & Baby",
        "home": "Home",
        "gifts": "Gifts",
        "sale": "Sale",
    }
    return [
        {
            "slotId": hit["row"]["id"],
            "title": hit["row"]["title"],
            "priceDisplay": _fmt_price(float(hit["row"]["price"]), is_vi),
            "image": hit["row"]["image"],
            "departmentLabel": dept_labels.get(hit["row"]["department"], hit["row"]["department"].title()),
            "ragScore": hit["score"],
            "ragModel": hit["model"],
        }
        for hit in hybrid_hits
    ]


_COLOR_HARMONY: dict[str, list[str]] = {
    "navy": ["ivory", "khaki", "camel", "cognac", "taupe", "obsidian"],
    "ivory": ["navy", "camel", "khaki", "cognac", "burgundy", "olive"],
    "camel": ["ivory", "navy", "obsidian", "cognac", "burgundy", "taupe"],
    "khaki": ["navy", "ivory", "cognac", "olive", "camel"],
    "olive": ["ivory", "khaki", "camel", "cognac", "navy"],
    "taupe": ["ivory", "navy", "cognac", "obsidian", "camel"],
    "cognac": ["navy", "ivory", "khaki", "camel", "olive", "obsidian"],
    "burgundy": ["ivory", "navy", "camel", "obsidian", "taupe"],
    "obsidian": ["ivory", "camel", "taupe", "burgundy", "cognac"],
}

_ROLE_LABELS_VI = {
    "top": "ÁO / LỚP NỀN",
    "dress": "VÁY ĐẦM",
    "outerwear": "ÁO KHOÁC NGOÀI",
    "bottom": "QUẦN / CHÂN VÁY",
    "shoes": "GIÀY / BỐT DA",
    "bag": "TÚI XÁCH DA",
    "accessory": "PHỤ KIỆN PHỐI KÈM",
    "watch": "ĐỒNG HỒ",
    "fragrance": "NƯỚC HOA",
}

_ROLE_LABELS_EN = {
    "top": "BASE LAYER / TOP",
    "dress": "DRESS",
    "outerwear": "OUTERWEAR LAYER",
    "bottom": "TAILORED BOTTOMS",
    "shoes": "FOOTWEAR",
    "bag": "SIGNATURE HANDBAG",
    "accessory": "LEATHER & SILK ACCESSORY",
    "watch": "FINE TIMEPIECE",
    "fragrance": "SIGNATURE FRAGRANCE",
}


def _infer_sql_role(row: sqlite3.Row) -> str:
    sub = (row["subcategory"] or "").lower()
    title = (row["title"] or "").lower()
    if sub == "watches":
        return "watch"
    if sub == "fragrance":
        return "fragrance"
    if sub == "bags":
        return "bag"
    if sub in ("shoes", "accessories-edit"):
        return "shoes"
    if sub == "accessories":
        return "accessory"
    if sub in ("pants", "skirts"):
        return "bottom"
    if sub == "dresses":
        return "dress"
    if sub in ("coats-jackets", "jackets", "blazers", "tailoring"):
        return "outerwear"
    if sub in ("sweaters", "polo-shirts", "shirts", "shirts-blouses", "sweatshirts"):
        return "top"
    if "watch" in title:
        return "watch"
    if "parfum" in title:
        return "fragrance"
    if "handbag" in title or "tote" in title:
        return "bag"
    if "loafer" in title or "boot" in title:
        return "shoes"
    if "dress" in title:
        return "dress"
    if any(w in title for w in ("chino", "trouser", "pant", "skirt")):
        return "bottom"
    if any(w in title for w in ("overcoat", "trench", "blazer", "tuxedo", "jacket", "coat")):
        return "outerwear"
    if "scarf" in title or "wallet" in title or re.search(r"\bbelt\b", title):
        return "accessory"
    return "top"


def _build_outfit_suggestions(
    conn: sqlite3.Connection,
    query: str,
    is_vi: bool = True,
    anchor_slot_id: Optional[str] = None,
) -> tuple[Optional[sqlite3.Row], list[dict[str, Any]]]:
    """Curate a real head-to-toe 3-piece complementary outfit (never repeating Polo + Polo or Sweater + Sweater)."""
    q = query.lower()
    pinned_anchor: Optional[sqlite3.Row] = None
    if anchor_slot_id:
        pinned_anchor = conn.execute(
            "SELECT * FROM products WHERE id = ? AND active = 1",
            (anchor_slot_id,),
        ).fetchone()

    if pinned_anchor is not None:
        dept = pinned_anchor["department"] if pinned_anchor["department"] in ("women", "men") else "women"
    else:
        dept = "women" if any(k in q for k in ("nữ", "women", "váy", "đầm", "túi", "chân váy", "trench")) else "men"
        if not any(k in q for k in ("nam", "men", "polo", "vest", "tuxedo", "oxford", "chino", "loafer", "nữ", "women", "váy", "đầm", "túi")):
            dept = "women" if any(k in q for k in ("len", "sweater", "blazer", "công sở")) else "men"

    rows = conn.execute(
        "SELECT * FROM products WHERE active = 1 AND stock > 0 AND department = ?",
        (dept,),
    ).fetchall()
    if not rows:
        return None, []

    # Detect desired anchor piece from user prompt (e.g. "áo polo nam xanh navy", "váy đầm nữ", "áo len kem")
    anchor_role_hint: Optional[str] = None
    if any(k in q for k in ("váy", "đầm", "dress")):
        anchor_role_hint = "dress"
    elif any(k in q for k in ("blazer", "trench", "khoác", "măng tô", "overcoat", "vest", "tuxedo")):
        anchor_role_hint = "outerwear"
    elif any(k in q for k in ("quần", "chino", "trouser", "chân váy", "skirt")):
        anchor_role_hint = "bottom"
    elif any(k in q for k in ("giày", "loafer", "bốt", "boot")):
        anchor_role_hint = "shoes"
    elif any(k in q for k in ("túi", "handbag")):
        anchor_role_hint = "bag"
    elif any(k in q for k in ("polo", "sơ mi", "oxford", "áo len", "sweater", "áo")):
        anchor_role_hint = "top"

    color_hint: Optional[str] = None
    for trigger, ck in (
        ("navy", "navy"),
        ("xanh", "navy"),
        ("kem", "ivory"),
        ("trắng", "ivory"),
        ("ivory", "ivory"),
        ("camel", "camel"),
        ("nâu", "cognac"),
        ("đen", "obsidian"),
        ("khaki", "khaki"),
        ("đỏ", "burgundy"),
    ):
        if trigger in q:
            color_hint = ck
            break

    def _anchor_score(r: sqlite3.Row) -> int:
        sc = 0
        if anchor_role_hint and _infer_sql_role(r) == anchor_role_hint:
            sc += 40
        if color_hint and (r["color_key"] == color_hint or color_hint in (r["title"] or "").lower()):
            sc += 25
        if "polo" in q and "polo" in (r["title"] or "").lower():
            sc += 25
        if ("sơ mi" in q or "oxford" in q) and "oxford" in (r["title"] or "").lower():
            sc += 25
        if ("len" in q or "sweater" in q) and "sweater" in (r["title"] or "").lower():
            sc += 25
        if (r["image"] or "").startswith("/images/studio/"):
            sc += 8
        return sc

    anchor = pinned_anchor if pinned_anchor is not None else max(rows, key=_anchor_score)
    anchor_role = _infer_sql_role(anchor)
    anchor_color = (anchor["color_key"] or "navy").lower()
    harmony = _COLOR_HARMONY.get(anchor_color, ["ivory", "camel", "cognac", "navy"])

    if dept == "men":
        role_plan = {
            "top": ["bottom", "outerwear", "shoes"],
            "bottom": ["top", "outerwear", "shoes"],
            "outerwear": ["top", "bottom", "shoes"],
            "shoes": ["bottom", "top", "accessory"],
        }.get(anchor_role, ["bottom", "outerwear", "shoes"])
    else:
        role_plan = {
            "top": ["bottom", "outerwear", "bag"],
            "dress": ["outerwear", "bag", "shoes"],
            "outerwear": ["top", "bottom", "bag"],
            "bottom": ["top", "outerwear", "bag"],
            "bag": ["dress", "outerwear", "shoes"],
            "shoes": ["bottom", "outerwear", "bag"],
        }.get(anchor_role, ["bottom", "outerwear", "bag"])

    # If user asked for a general outfit ("set đồ công sở") without specifying an anchor garment, include anchor as piece 1
    include_anchor = pinned_anchor is None and anchor_role_hint is None
    picked: list[tuple[str, sqlite3.Row]] = []
    used_ids = {anchor["id"]}
    if include_anchor:
        picked.append((anchor_role, anchor))

    for target_role in role_plan:
        if len(picked) >= 3:
            break
        cands = [r for r in rows if r["id"] not in used_ids and _infer_sql_role(r) == target_role]
        if not cands:
            continue

        def _pair_score(r: sqlite3.Row) -> int:
            sc = 0
            ck = (r["color_key"] or "").lower()
            if ck in harmony:
                sc += 30 - harmony.index(ck) * 3
            if target_role in ("bottom", "top") and anchor_role in ("bottom", "top") and ck == anchor_color:
                sc -= 18
            if (r["image"] or "").startswith(("/images/studio/", "/images/brand/")):
                sc += 10
            return sc

        best = max(cands, key=_pair_score)
        used_ids.add(best["id"])
        picked.append((target_role, best))

    labels = _ROLE_LABELS_VI if is_vi else _ROLE_LABELS_EN
    return anchor, [
        {
            "slotId": r["id"],
            "title": r["title"],
            "priceDisplay": _fmt_price(float(r["price"]), is_vi),
            "image": r["image"],
            "departmentLabel": labels.get(role, role.upper()),
        }
        for role, r in picked
    ]


def handle_customer_ai_chat(
    conn: sqlite3.Connection,
    message: str,
    language: str = "vi",
    current_slot_id: Optional[str] = None,
) -> dict[str, Any]:
    """Answer a customer question using SQL catalog + active RAG rules + Gemini 3.5 Flash Lite (or local fallback)."""
    clean = message.strip()
    low = clean.lower()
    is_vi = language == "vi"

    # 1. Detect intent & escalation
    escalate = any(
        k in low
        for k in (
            "khiếu nại",
            "nhân viên",
            "tư vấn viên",
            "gặp người",
            "hóa đơn vat",
            "thêu thêm",
            "complaint",
            "human",
            "agent",
            "refund",
            "hoàn tiền",
        )
    )

    order_match = re.search(r"#?MS-\d{4}-\d{3,5}", clean, re.IGNORECASE)
    size_info = _suggest_size(clean)
    is_policy = any(
        k in low
        for k in ("thanh toán", "vietqr", "cod", "momo", "vnpay", "đổi trả", "ship", "giao hàng", "payment", "return", "shipping", "mã giảm", "promo")
    )

    if escalate:
        intent = "complaint"
    elif order_match:
        intent = "order-tracking"
    elif size_info or any(k in low for k in ("size", "cỡ", "mặc gì", "bao nhiêu kg")):
        intent = "size-advice"
    elif is_policy:
        intent = "policy-payment"
    else:
        intent = "product-styling"

    # 2. Hybrid Vector + SQL Retrieval over RAG Knowledge Base + Orders + Catalog
    kb_hits = retrieve_knowledge_rules(conn, clean, top_k=4)
    kb_rows = [h["row"] for h in kb_hits]
    kb_context = "\n".join(
        f"- [relevance={h['score']:.2f}] {h['row']['topic_vi'] if is_vi else h['row']['topic_en']}: "
        f"{h['row']['content_vi'] if is_vi else h['row']['content_en']}"
        for h in kb_hits
    )
    rag_sources: list[dict[str, Any]] = [
        {
            "docType": "knowledge",
            "refId": str(h["row"]["id"]),
            "title": str(h["row"]["topic_vi"] if is_vi else h["row"]["topic_en"]),
            "score": h["score"],
            "model": h["model"],
        }
        for h in kb_hits[:2]
    ]

    found_order = None
    if order_match:
        code = order_match.group(0).upper()
        if not code.startswith("#"):
            code = "#" + code
        found_order = conn.execute("SELECT * FROM orders WHERE UPPER(id) = ?", (code,)).fetchone()

    current_product = None
    if current_slot_id:
        current_product = conn.execute(
            "SELECT * FROM products WHERE id = ? AND active = 1",
            (current_slot_id,),
        ).fetchone()

    suggestions: list[dict[str, Any]] = []
    outfit_anchor = None
    is_outfit_query = any(
        k in low
        for k in (
            "phối đồ",
            "phối với",
            "mặc với gì",
            "set đồ",
            "outfit",
            "complete the look",
            "style with",
            "công sở",
            "đi tiệc",
            "dạo phố",
        )
    )
    refers_to_current = current_product is not None and (
        any(k in low for k in ("sản phẩm này", "mẫu này", "chiếc này", "món này", "this piece", "this item", "this product"))
        or current_product["title"].lower() in low
    )
    if is_outfit_query:
        outfit_anchor, suggestions = _build_outfit_suggestions(
            conn,
            clean,
            is_vi=is_vi,
            anchor_slot_id=current_slot_id if refers_to_current else None,
        )
    elif intent in ("product-styling", "size-advice"):
        if refers_to_current and current_product is not None:
            suggestions = [
                {
                    "slotId": current_product["id"],
                    "title": current_product["title"],
                    "priceDisplay": _fmt_price(float(current_product["price"]), is_vi),
                    "image": current_product["image"],
                    "departmentLabel": current_product["department"].upper(),
                }
            ]
        else:
            suggestions = _search_catalog(conn, clean, limit=3, is_vi=is_vi)

    # 3. Try real Google Gemini 3.5 Flash Lite first if GEMINI_API_KEY is configured
    gemini_reply: Optional[str] = None
    if is_gemini_configured():
        order_ctx = (
            f"Matched order {found_order['id']}: status={found_order['status']}, "
            f"payment={found_order['payment_label']}, total={_fmt_price(found_order['total'], is_vi)}, city={found_order['city']}."
            if found_order
            else "No specific order matched."
        )
        viewing_ctx = (
            f"Customer is currently viewing product: '{current_product['title']}' "
            f"(SKU={current_product['sku']}, department={current_product['department']}, "
            f"color={current_product['color_key']}, price={_fmt_price(float(current_product['price']), is_vi)}, "
            f"stock={current_product['stock']}, material={current_product['material_cert']})."
            if current_product is not None
            else "Customer is browsing the storefront (not on a specific product page)."
        )
        prod_ctx = (
            "\n".join(f"- [{p['departmentLabel']}] {p['title']} ({p['priceDisplay']})" for p in suggestions)
            if suggestions
            else "None."
        )
        outfit_ctx = (
            f"OUTFIT STYLING MODE: Anchor item is '{outfit_anchor['title']}' ({outfit_anchor['color_key']}). "
            "Explain briefly why the 3 complementary pieces below (each a DIFFERENT garment/accessory role, never duplicate types) create a balanced Quiet Luxury look in color and silhouette."
            if is_outfit_query and outfit_anchor
            else ""
        )
        size_ctx = (
            f"Calculated size recommendation: {size_info[0]} for {size_info[1]}, {size_info[2]}."
            if size_info
            else "No height/weight extracted."
        )
        currency_rule = "Display all prices in VNĐ using 1 USD = 26.000 VNĐ." if is_vi else "Display all prices in USD ($)."
        system_prompt = (
            "You are Maison Solène AI Concierge, a warm, concise luxury fashion stylist & advisor. "
            f"Respond strictly in {'Vietnamese' if is_vi else 'English'} in 2-4 crisp sentences. {currency_rule} "
            "Never mention any other fashion brand. Never recommend two items of the same type in one outfit. Ground every fact strictly in the provided context.\n\n"
            f"Active Policies (RAG):\n{kb_context}\n\n"
            f"{viewing_ctx}\n"
            f"{outfit_ctx}\n"
            f"Order Context: {order_ctx}\n"
            f"Size Context: {size_ctx}\n"
            f"Curated Catalog Items:\n{prod_ctx}"
        )
        gemini_reply = _call_gemini_rest(system_prompt, clean, temperature=0.35)

    if gemini_reply:
        for s in suggestions[:3]:
            if s.get("ragScore") is not None:
                rag_sources.append(
                    {
                        "docType": "product",
                        "refId": s["slotId"],
                        "title": s["title"],
                        "score": s["ragScore"],
                        "model": s.get("ragModel", "gemini-embedding-001"),
                    }
                )
        return {
            "text": gemini_reply,
            "intent": intent,
            "escalate": escalate,
            "suggestions": suggestions,
            "engine": _gemini_model(),
            "ragSources": rag_sources,
        }

    # 4. Smart deterministic RAG fallback (works offline & out-of-the-box)
    if found_order:
        status_map_vi = {
            "pending": "Chờ xác nhận",
            "packing": "Đang đóng gói hộp quà Navy",
            "shipping": "Đang vận chuyển",
            "completed": "Đã giao thành công",
            "cancelled": "Đã hủy",
            "returned": "Đã hoàn trả",
        }
        st_label = status_map_vi.get(found_order["status"], found_order["status"]) if is_vi else found_order["status"].title()
        reply = (
            f"Đơn hàng {found_order['id']} của {found_order['customer_name']} hiện đang ở trạng thái \"{st_label}\" "
            f"(Tổng {_fmt_price(found_order['total'], True)} · {found_order['payment_label']} · Giao tới {found_order['city']})."
            if is_vi
            else f"Order {found_order['id']} for {found_order['customer_name']} is currently \"{st_label}\" "
            f"(Total {_fmt_price(found_order['total'], False)} · {found_order['payment_label']} · Shipping to {found_order['city']})."
        )
    elif escalate:
        reply = (
            "Tôi đã ghi nhận yêu cầu đặc biệt của bạn và chuyển ngay hội thoại này tới chuyên viên CSKH Maison Solène trên cổng Quản trị. "
            "Nhân viên sẽ phản hồi trực tiếp tại đây trong giây lát."
            if is_vi
            else "I have logged your priority request and escalated this conversation to a Maison Solène Client Specialist in the Admin Portal."
        )
    elif size_info:
        sz, h_str, w_str = size_info
        reply = (
            f"Với số đo {h_str} · {w_str}, cỡ **{sz}** là lựa chọn chuẩn Classic Fit của Maison Solène. "
            "Nếu bạn chọn áo Blazer hoặc bốt Chelsea phom ôm nhẹ và thích thoải mái, nên cân nhắc tăng 1 cỡ. Dưới đây là vài mẫu nổi bật sẵn kho:"
            if is_vi
            else f"Based on {h_str} · {w_str}, size **{sz}** fits our signature Classic Fit best. "
            "For structured blazers or Chelsea boots, consider sizing up for a relaxed fit. Here are in-stock recommendations:"
        )
    elif is_policy:
        snippet = " ".join((r["content_vi"] if is_vi else r["content_en"]) for r in kb_rows[:3])
        reply = snippet or (
            "Maison Solène hỗ trợ 5 phương thức thanh toán (Thẻ, COD, VietQR, MoMo/VNPay/ZaloPay, Apple Pay/PayPal) và đổi trả miễn phí 30 ngày."
            if is_vi
            else "Maison Solène supports 5 payment methods (Card, COD, VietQR, E-Wallets, Apple Pay/PayPal) and 30-day complimentary returns."
        )
    else:
        if is_outfit_query and outfit_anchor and suggestions:
            lines = " · ".join(f"{p['departmentLabel']}: {p['title']} ({p['priceDisplay']})" for p in suggestions)
            reply = (
                f"Để phối chuẩn Quiet Luxury cùng **{outfit_anchor['title']}**, tôi chọn 3 món khác nhóm bổ trợ hài hòa màu sắc: {lines}. Bấm từng thẻ bên dưới để xem chi tiết:"
                if is_vi
                else f"To complete the look with **{outfit_anchor['title']}**, I curated 3 complementary wardrobe roles: {lines}. Tap any card below to explore:"
            )
        elif suggestions:
            reply = (
                f"Từ CSDL 156 thiết kế sẵn kho của Maison Solène, tôi chọn lọc {len(suggestions)} mẫu phù hợp nhất với yêu cầu của bạn (bấm vào từng mẫu để xem chi tiết hoặc chọn size):"
                if is_vi
                else f"From Maison Solène's live 156-item SQL catalog, here are {len(suggestions)} curated pieces matching your request:"
            )
        else:
            reply = (
                "Bạn có thể hỏi tôi về chọn size (VD: \"1m72 68kg mặc size nào\"), tìm sản phẩm theo ngân sách (VD: \"áo len nữ dưới $300\"), tra cứu đơn hàng (#MS-2026-1042) hoặc chính sách thanh toán."
                if is_vi
                else "Ask me for height/weight sizing (e.g., \"172cm 68kg\"), budget curation (e.g., \"women sweater under $300\"), order tracking (#MS-2026-1042), or payment policies."
            )

    for s in suggestions[:3]:
        if s.get("ragScore") is not None:
            rag_sources.append(
                {
                    "docType": "product",
                    "refId": s["slotId"],
                    "title": s["title"],
                    "score": s["ragScore"],
                    "model": s.get("ragModel", "local-tfidf-256"),
                }
            )

    return {
        "text": reply,
        "intent": intent,
        "escalate": escalate,
        "suggestions": suggestions,
        "engine": "local-rag-engine",
        "ragSources": rag_sources,
    }


def handle_business_copilot(
    conn: sqlite3.Connection,
    question: str,
    language: str = "vi",
) -> dict[str, Any]:
    """Answer executive BI questions directly from real-time SQL analytics + Hybrid Vector RAG + Gemini."""
    analytics = compute_business_analytics(conn)
    kpis = analytics["kpis"]
    depts = sorted(analytics["revenueByDepartment"], key=lambda x: x["revenue"], reverse=True)
    pays = sorted(analytics["paymentMix"], key=lambda x: x["revenue"], reverse=True)
    low_stock = analytics["lowStockProducts"][:5]
    is_vi = language == "vi"

    # Hybrid RAG context: retrieve top matching Knowledge Base policies & semantic product matches
    kb_hits = retrieve_knowledge_rules(conn, question, top_k=3)
    prod_hits = retrieve_products_hybrid(conn, question, limit=3)
    rag_sources = [
        {
            "docType": "knowledge",
            "refId": str(h["row"]["id"]),
            "title": str(h["row"]["topic_vi"] if is_vi else h["row"]["topic_en"]),
            "score": h["score"],
            "model": h["model"],
        }
        for h in kb_hits[:2]
    ] + [
        {
            "docType": "product",
            "refId": str(h["row"]["id"]),
            "title": str(h["row"]["title"]),
            "score": h["score"],
            "model": h["model"],
        }
        for h in prod_hits[:2]
    ]

    if is_gemini_configured():
        summary_json = json.dumps(
            {
                "kpis": kpis,
                "funnel": analytics.get("funnel", {}),
                "topDepartments": depts[:4],
                "paymentMix": pays,
                "lowStockTop5": [{"sku": p["sku"], "title": p["title"], "stock": p["stock"]} for p in low_stock],
            },
            ensure_ascii=False,
        )
        kb_ctx = "\n".join(
            f"- {h['row']['topic_vi'] if is_vi else h['row']['topic_en']}: {h['row']['content_vi'] if is_vi else h['row']['content_en']}"
            for h in kb_hits
        )
        prod_ctx = "\n".join(
            f"- {h['row']['sku']} · {h['row']['title']} (stock={h['row']['stock']}, price={_fmt_price(float(h['row']['price']), is_vi)})"
            for h in prod_hits
        )
        currency_rule = "Display every currency figure in VNĐ using exact rate 1 USD = 26.000 VNĐ." if is_vi else "Display currency figures in USD ($)."
        system_prompt = (
            "You are Maison Solène AI Business Intelligence Copilot for the executive admin dashboard. "
            f"Answer strictly in {'Vietnamese' if is_vi else 'English'} using exact numbers from the SQL telemetry and Hybrid RAG context below. {currency_rule} "
            "Provide concrete, actionable retail recommendations in 3-5 crisp bullet points.\n\n"
            f"Live SQL Telemetry (raw values in USD): {summary_json}\n\n"
            f"Retrieved Policies (Vector RAG):\n{kb_ctx}\n\n"
            f"Retrieved Relevant SKUs (Vector RAG):\n{prod_ctx}"
        )
        gemini_answer = _call_gemini_rest(system_prompt, question.strip(), temperature=0.3)
        if gemini_answer:
            return {
                "answer": gemini_answer,
                "engine": _gemini_model(),
                "kpis": kpis,
                "ragSources": rag_sources,
            }

    # Deterministic SQL-grounded executive summary fallback
    q = question.lower()
    top_dept = depts[0] if depts else {"department": "women", "revenue": 0, "units": 0}
    top_pay = pays[0] if pays else {"category": "vietqr", "count": 0, "revenue": 0}

    if any(k in q for k in ("tồn kho", "nhập hàng", "stock", "restock", "hết hàng")):
        items_txt = ", ".join(f"{p['sku']} ({p['title'][:28]}… còn {p['stock']})" for p in low_stock[:3])
        ans = (
            f"Hiện có {kpis['lowStockCount']} SKU tồn kho thấp (≤ 8 chiếc) trong tổng số {kpis['totalProducts']} sản phẩm. "
            f"Ưu tiên nhập gấp: {items_txt}. Gợi ý bật cảnh báo tự động khi tồn dưới 5 chiếc."
            if is_vi
            else f"There are {kpis['lowStockCount']} low-stock SKUs (≤ 8 units) across {kpis['totalProducts']} products. "
            f"Priority restock: {items_txt}."
        )
    elif any(k in q for k in ("thanh toán", "payment", "vietqr", "momo", "vnpay", "cod")):
        ans = (
            f"Phương thức dẫn đầu doanh thu là **{top_pay['category'].upper()}** ({_fmt_price(top_pay['revenue'], True)} · {top_pay['count']} đơn). "
            f"Tỷ lệ đặt hàng qua Mobile đạt {kpis['mobilePct']}% — nên đặt VietQR & Ví điện tử (MoMo/VNPay) lên vị trí ưu tiên đầu tiên trên màn hình thanh toán di động."
            if is_vi
            else f"Top payment method by revenue is **{top_pay['category'].upper()}** (${top_pay['revenue']:,.2f} across {top_pay['count']} orders), with {kpis['mobilePct']}% Mobile share."
        )
    elif any(k in q for k in ("bỏ giỏ", "abandoned", "khách hàng", "vip", "rfm")):
        ans = (
            f"Đang có {kpis['abandonedOpenCount']} giỏ hàng bỏ dở chưa nhắc với tổng giá trị {_fmt_price(kpis['abandonedOpenValue'], True)}, cùng {kpis['vipCustomerCount']} khách VIP Atelier (LTV ≥ {_fmt_price(1200, True)}). "
            f"Khuyến nghị kích hoạt AI gửi email nhắc kèm mã SOLENE10 để thu hồi tối thiểu 25–35% doanh thu bỏ giỏ."
            if is_vi
            else f"There are {kpis['abandonedOpenCount']} unreminded abandoned carts worth ${kpis['abandonedOpenValue']:,.2f} and {kpis['vipCustomerCount']} VIP Atelier clients (LTV ≥ $1,200)."
        )
    else:
        ans = (
            f"Tổng doanh thu thuần từ CSDL SQLite đạt **{_fmt_price(kpis['totalRevenue'], True)}** ({kpis['totalOrders']} đơn · AOV {_fmt_price(kpis['aov'], True)} · Mobile {kpis['mobilePct']}%). "
            f"Danh mục dẫn đầu: **{top_dept['department'].upper()}** ({_fmt_price(top_dept['revenue'], True)}, {top_dept['units']} SP). "
            f"AI CSKH tự giải quyết {kpis['aiResolvedPct']}% hội thoại ({kpis['needsHumanCount']} phiên chờ nhân viên) và phát hiện {kpis['lowStockCount']} SKU cần nhập thêm."
            if is_vi
            else f"Live SQL net revenue is **${kpis['totalRevenue']:,.2f}** ({kpis['totalOrders']} orders · AOV ${kpis['aov']:,.2f} · {kpis['mobilePct']}% Mobile). "
            f"Leading department: **{top_dept['department'].upper()}** (${top_dept['revenue']:,.2f}). "
            f"AI Care auto-resolution is {kpis['aiResolvedPct']}% with {kpis['lowStockCount']} low-stock SKUs."
        )

    return {"answer": ans, "engine": "local-rag-engine", "kpis": kpis, "ragSources": rag_sources}
