"""Maison Solène FastAPI Backend — Auth (JWT), 156-SKU Catalog, Orders, SQL BI Analytics & Gemini AI."""

from __future__ import annotations

import base64
import json
import os
import re
import sqlite3
import time
import uuid
from contextlib import asynccontextmanager
from datetime import datetime
from typing import Any, Optional

from fastapi import FastAPI, Header, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from ai_service import handle_business_copilot, handle_customer_ai_chat, is_gemini_configured
from analytics_service import compute_business_analytics
from auth import create_access_token, decode_access_token, hash_password, verify_password
from database import PROJECT_ROOT, get_conn, init_and_seed_db, now_str
from rag_engine import (
    build_knowledge_doc_text,
    build_product_doc_text,
    delete_single_document,
    get_rag_status,
    sync_rag_index,
    upsert_single_document,
)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_and_seed_db()
    yield


app = FastAPI(
    title="Maison Solène API",
    description=(
        "Full-stack Luxury Fashion E-Commerce Backend: JWT Auth, 156-SKU Catalog, "
        "Multi-Payment Orders, SQL Business Intelligence, and Google Gemini 2.5 Flash AI Concierge & Copilot."
    ),
    version="2.0.0",
    lifespan=lifespan,
)

cors_origins = [
    o.strip()
    for o in os.environ.get("CORS_ORIGINS", "http://127.0.0.1:5173,http://localhost:5173").split(",")
    if o.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Helpers & Serializers (exact match for Frontend StoreContext TypeScript types)
# ---------------------------------------------------------------------------

def _time_hm() -> str:
    return datetime.now().strftime("%H:%M")


def _record_audit(conn: sqlite3.Connection, actor: str, action: str, target: str) -> dict[str, Any]:
    entry = {
        "id": f"log-{int(time.time() * 1000)}-{uuid.uuid4().hex[:6]}",
        "actor": actor,
        "action": action,
        "target": target,
        "timestamp": now_str(),
    }
    conn.execute(
        "INSERT INTO audit_logs (id, actor, action, target, timestamp) VALUES (?, ?, ?, ?, ?)",
        (entry["id"], entry["actor"], entry["action"], entry["target"], entry["timestamp"]),
    )
    return entry


def _serialize_orders(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    order_rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC, id DESC").fetchall()
    item_rows = conn.execute("SELECT * FROM order_items ORDER BY id ASC").fetchall()
    items_by_order: dict[str, list[dict[str, Any]]] = {}
    for it in item_rows:
        items_by_order.setdefault(it["order_id"], []).append(
            {
                "slotId": it["slot_id"],
                "sku": it["sku"],
                "title": it["title"],
                "department": it["department"],
                "price": float(it["price"]),
                "size": it["size"],
                "colorLabel": it["color_label"],
                "quantity": int(it["quantity"]),
                "image": it["image"],
            }
        )
    result = []
    for o in order_rows:
        result.append(
            {
                "id": o["id"],
                "customerName": o["customer_name"],
                "customerEmail": o["customer_email"],
                "city": o["city"],
                "createdAt": o["created_at"],
                "status": o["status"],
                "paymentCategory": o["payment_category"],
                "paymentLabel": o["payment_label"],
                "paid": bool(o["paid"]),
                "deliveryMethod": o["delivery_method"],
                "deliveryCost": float(o["delivery_cost"]),
                "subtotal": float(o["subtotal"]),
                "total": float(o["total"]),
                "device": o["device"],
                "items": items_by_order.get(o["id"], []),
            }
        )
    return result


def _serialize_conversations(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    conv_rows = conn.execute("SELECT * FROM ai_conversations ORDER BY rowid ASC").fetchall()
    msg_rows = conn.execute("SELECT * FROM ai_messages ORDER BY rowid ASC").fetchall()
    msgs_by_conv: dict[str, list[dict[str, Any]]] = {}
    for m in msg_rows:
        item: dict[str, Any] = {
            "id": m["id"],
            "sender": m["sender"],
            "text": m["text"],
            "timestamp": m["timestamp"],
        }
        if m["suggestions_json"]:
            try:
                item["suggestions"] = json.loads(m["suggestions_json"])
            except ValueError:
                pass
        msgs_by_conv.setdefault(m["conversation_id"], []).append(item)

    return [
        {
            "id": c["id"],
            "customerName": c["customer_name"],
            "customerEmail": c["customer_email"],
            "intent": c["intent"],
            "status": c["status"],
            "updatedAt": c["updated_at"],
            "messages": msgs_by_conv.get(c["id"], []),
        }
        for c in conv_rows
    ]


def _serialize_knowledge(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM ai_knowledge_rules ORDER BY rowid DESC").fetchall()
    return [
        {
            "id": r["id"],
            "topicEn": r["topic_en"],
            "topicVi": r["topic_vi"],
            "contentEn": r["content_en"],
            "contentVi": r["content_vi"],
            "enabled": bool(r["enabled"]),
        }
        for r in rows
    ]


def _serialize_promos(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM promo_codes ORDER BY rowid DESC").fetchall()
    return [
        {
            "code": r["code"],
            "discountPct": int(r["discount_pct"]),
            "usageCount": int(r["usage_count"]),
            "maxUses": int(r["max_uses"]),
            "expiresAt": r["expires_at"],
            "active": bool(r["active"]),
        }
        for r in rows
    ]


def _serialize_abandoned(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM abandoned_carts ORDER BY rowid ASC").fetchall()
    return [
        {
            "id": r["id"],
            "customerName": r["customer_name"],
            "email": r["email"],
            "device": r["device"],
            "itemsSummary": r["items_summary"],
            "cartValue": float(r["cart_value"]),
            "abandonedAt": r["abandoned_at"],
            "likelyReasonEn": r["likely_reason_en"],
            "likelyReasonVi": r["likely_reason_vi"],
            "reminded": bool(r["reminded"]),
        }
        for r in rows
    ]


def _serialize_reviews(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM reviews ORDER BY date DESC").fetchall()
    return [
        {
            "id": r["id"],
            "slotId": r["slot_id"],
            "productTitle": r["product_title"],
            "author": r["author"],
            "rating": int(r["rating"]),
            "comment": r["comment"],
            "date": r["date"],
            "status": r["status"],
        }
        for r in rows
    ]


def _serialize_appointments(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM appointments ORDER BY date ASC").fetchall()
    return [
        {
            "id": r["id"],
            "customerName": r["customer_name"],
            "boutique": r["boutique"],
            "date": r["date"],
            "serviceEn": r["service_en"],
            "serviceVi": r["service_vi"],
            "status": r["status"],
        }
        for r in rows
    ]


def _serialize_audit_logs(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM audit_logs ORDER BY rowid DESC LIMIT 50").fetchall()
    return [dict(r) for r in rows]


def _serialize_product_overrides(conn: sqlite3.Connection) -> dict[str, dict[str, Any]]:
    rows = conn.execute("SELECT id, title, image, price, stock, active FROM products").fetchall()
    return {
        r["id"]: {
            "title": str(r["title"]),
            "image": str(r["image"]),
            "price": float(r["price"]),
            "stock": int(r["stock"]),
            "active": bool(r["active"]),
        }
        for r in rows
    }


def _serialize_custom_products(conn: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = conn.execute("SELECT * FROM products WHERE id LIKE 'custom-%' ORDER BY rowid DESC").fetchall()
    return [
        {
            "id": r["id"],
            "sku": r["sku"],
            "slotNumber": int(r["slot_number"]),
            "title": r["title"],
            "collection": r["collection"],
            "department": r["department"],
            "subcategory": r["subcategory"],
            "price": float(r["price"]),
            "originalPrice": float(r["original_price"] or 0),
            "stock": int(r["stock"]),
            "active": bool(r["active"]),
            "colorKey": r["color_key"],
            "image": r["image"],
            "materialCert": r["material_cert"],
            "styleTag": r["style_tag"],
            "badge": r["badge"],
        }
        for r in rows
    ]


def _serialize_existing_product_ids(conn: sqlite3.Connection) -> list[str]:
    rows = conn.execute("SELECT id FROM products").fetchall()
    return [str(r["id"]) for r in rows]


def _backend_status_payload(conn: sqlite3.Connection) -> dict[str, Any]:
    count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
    gemini_on = is_gemini_configured()
    rag = get_rag_status(conn)
    return {
        "connected": True,
        "dbEngine": "SQLite",
        "aiEngine": os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite") if gemini_on else "local-rag-engine",
        "geminiConfigured": gemini_on,
        "productCount": int(count),
        "ragStatus": rag,
    }


# ---------------------------------------------------------------------------
# Pydantic Request Models
# ---------------------------------------------------------------------------

class RegisterRequest(BaseModel):
    email: str
    fullName: str
    password: str = Field(min_length=6)
    city: str = "TP. Hồ Chí Minh"


class LoginRequest(BaseModel):
    email: str
    password: str


class ProductPatchRequest(BaseModel):
    price: Optional[float] = None
    stock: Optional[int] = None
    active: Optional[bool] = None
    title: Optional[str] = None
    image: Optional[str] = None


class ProductCreateRequest(BaseModel):
    title: str
    department: str = "women"
    subcategory: str = "New Arrivals"
    collection: str = "Maison Solène Collection"
    price: float = Field(gt=0)
    stock: int = Field(default=15, ge=0)
    image: str = "/images/studio/01_women_sweater.jpg"
    colorKey: str = "navy"
    materialCert: str = "Certified Organic Natural Fiber"
    styleTag: str = "New Arrival"
    badge: str = "NEW ARRIVAL"


class OrderItemPayload(BaseModel):
    slotId: str
    sku: str
    title: str
    department: str
    price: float
    size: str
    colorLabel: str
    quantity: int = 1
    image: str


class CreateOrderRequest(BaseModel):
    id: Optional[str] = None
    customerName: str
    customerEmail: str
    city: str = "TP. Hồ Chí Minh"
    paymentCategory: str
    paymentLabel: str
    deliveryMethod: str
    deliveryCost: float = 0.0
    promoCode: Optional[str] = None
    discountAmount: float = 0.0
    device: str = "Mobile"
    items: list[OrderItemPayload]


class OrderStatusPatchRequest(BaseModel):
    orderId: Optional[str] = None
    status: str


class AiChatRequest(BaseModel):
    message: str
    language: str = "vi"
    conversationId: str = "conv-live-guest"
    currentSlotId: Optional[str] = None


class AiCopilotRequest(BaseModel):
    question: str
    language: str = "vi"


class AgentReplyRequest(BaseModel):
    text: str


class ConversationStatusRequest(BaseModel):
    status: str


class KnowledgeCreateRequest(BaseModel):
    topicVi: str
    contentVi: str
    topicEn: Optional[str] = None
    contentEn: Optional[str] = None


class PromoCreateRequest(BaseModel):
    code: str
    discountPct: int = Field(ge=1, le=80)
    maxUses: int = Field(default=500, ge=1)
    expiresAt: str = "2027-06-30"


class ReviewStatusRequest(BaseModel):
    status: str


class ReviewCreateRequest(BaseModel):
    slotId: str
    productTitle: str
    author: str
    rating: int = Field(ge=1, le=5)
    comment: str


class AppointmentStatusRequest(BaseModel):
    status: str


class AppointmentCreateRequest(BaseModel):
    customerName: str
    boutique: str
    date: str
    serviceEn: str
    serviceVi: Optional[str] = None


class AnalyticsEventRequest(BaseModel):
    eventType: str
    slotId: Optional[str] = None
    device: str = "Mobile"
    metadata: Optional[dict[str, Any]] = None


class ImageUploadRequest(BaseModel):
    filename: str = "product.jpg"
    dataUrl: str


# ---------------------------------------------------------------------------
# Health & Bootstrap Routes
# ---------------------------------------------------------------------------

@app.get("/api/health")
def health_check() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {"status": "ok", **_backend_status_payload(conn)}
    finally:
        conn.close()


@app.get("/api/admin/bootstrap")
def admin_bootstrap() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {
            "backendStatus": _backend_status_payload(conn),
            "orders": _serialize_orders(conn),
            "productOverrides": _serialize_product_overrides(conn),
            "customProducts": _serialize_custom_products(conn),
            "existingProductIds": _serialize_existing_product_ids(conn),
            "aiConversations": _serialize_conversations(conn),
            "knowledgeRules": _serialize_knowledge(conn),
            "promoCodes": _serialize_promos(conn),
            "abandonedCarts": _serialize_abandoned(conn),
            "reviews": _serialize_reviews(conn),
            "appointments": _serialize_appointments(conn),
            "auditLogs": _serialize_audit_logs(conn),
            "analytics": compute_business_analytics(conn),
        }
    finally:
        conn.close()


@app.get("/api/admin/analytics")
def admin_analytics() -> dict[str, Any]:
    conn = get_conn()
    try:
        return compute_business_analytics(conn)
    finally:
        conn.close()


@app.get("/api/rag/status")
def rag_status() -> dict[str, Any]:
    conn = get_conn()
    try:
        return get_rag_status(conn)
    finally:
        conn.close()


@app.post("/api/rag/reindex")
def rag_reindex() -> dict[str, Any]:
    conn = get_conn()
    try:
        status = sync_rag_index(conn, force_rebuild=True, use_remote=True)
        _record_audit(
            conn,
            "Admin (Hybrid RAG)",
            f"Đồng bộ lại {status['totalVectors']} vector ({status['embeddingModel']})",
            "rag_embeddings",
        )
        conn.commit()
        return status
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Auth (JWT) Routes
# ---------------------------------------------------------------------------

@app.post("/api/auth/register")
def auth_register(body: RegisterRequest) -> dict[str, Any]:
    email = body.email.strip().lower()
    if "@" not in email:
        raise HTTPException(status_code=400, detail="Invalid email address")
    conn = get_conn()
    try:
        exists = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
        if exists:
            raise HTTPException(status_code=409, detail="Email already registered")
        pw_hash = hash_password(body.password)
        cur = conn.execute(
            "INSERT INTO users (email, full_name, password_hash, role, city, created_at) VALUES (?, ?, ?, 'customer', ?, ?)",
            (email, body.fullName.strip(), pw_hash, body.city.strip(), now_str()),
        )
        user_id = cur.lastrowid
        _record_audit(conn, "Auth", "Đăng ký tài khoản mới", email)
        conn.commit()
        user = {"id": user_id, "email": email, "fullName": body.fullName.strip(), "role": "customer", "city": body.city}
        token = create_access_token({"sub": str(user_id), "email": email, "role": "customer"})
        return {"token": token, "user": user}
    finally:
        conn.close()


@app.post("/api/auth/login")
def auth_login(body: LoginRequest) -> dict[str, Any]:
    email = body.email.strip().lower()
    conn = get_conn()
    try:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        if not row or not verify_password(body.password, row["password_hash"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        user = {
            "id": row["id"],
            "email": row["email"],
            "fullName": row["full_name"],
            "role": row["role"],
            "city": row["city"],
        }
        token = create_access_token({"sub": str(row["id"]), "email": row["email"], "role": row["role"]})
        if row["role"] in ("admin", "staff"):
            _record_audit(conn, row["full_name"], f"Đăng nhập JWT ({row['role'].upper()})", row["email"])
            conn.commit()
        return {"token": token, "user": user}
    finally:
        conn.close()


@app.get("/api/auth/me")
def auth_me(authorization: Optional[str] = Header(default=None)) -> dict[str, Any]:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    payload = decode_access_token(authorization.split(" ", 1)[1].strip())
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    conn = get_conn()
    try:
        row = conn.execute("SELECT id, email, full_name, role, city FROM users WHERE email = ?", (payload["email"],)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="User not found")
        return {
            "user": {
                "id": row["id"],
                "email": row["email"],
                "fullName": row["full_name"],
                "role": row["role"],
                "city": row["city"],
            }
        }
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Products & Inventory Routes (156 SKUs)
# ---------------------------------------------------------------------------

@app.get("/api/products")
def list_products(
    department: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None),
    low_stock: bool = Query(default=False),
) -> dict[str, Any]:
    conn = get_conn()
    try:
        sql = "SELECT * FROM products WHERE 1=1"
        params: list[Any] = []
        if department and department != "all":
            sql += " AND department = ?"
            params.append(department)
        if q:
            like = f"%{q.strip().lower()}%"
            sql += " AND (LOWER(title) LIKE ? OR LOWER(sku) LIKE ? OR LOWER(subcategory) LIKE ?)"
            params.extend([like, like, like])
        if low_stock:
            sql += " AND stock <= 8"
        sql += " ORDER BY department, slot_number ASC"
        rows = conn.execute(sql, params).fetchall()
        return {"count": len(rows), "items": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.post("/api/uploads/image")
def upload_product_image(body: ImageUploadRequest) -> dict[str, Any]:
    """Decode base64 data URL from admin file picker and save cleanly to public/images/uploads/."""
    m = re.match(r"^data:image/(jpeg|jpg|png|webp|gif);base64,(.+)$", body.dataUrl.strip(), re.IGNORECASE | re.DOTALL)
    if not m:
        raise HTTPException(status_code=400, detail="Unsupported image format. Use JPG, PNG, or WEBP.")
    ext = m.group(1).lower().replace("jpeg", "jpg")
    try:
        raw = base64.b64decode(m.group(2), validate=True)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid base64 image payload.")
    if len(raw) > 8 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Image exceeds 8MB limit.")
    upload_dir = PROJECT_ROOT / "public" / "images" / "uploads"
    upload_dir.mkdir(parents=True, exist_ok=True)
    safe_name = f"upload-{uuid.uuid4().hex[:10]}.{ext}"
    (upload_dir / safe_name).write_bytes(raw)
    return {"url": f"/images/uploads/{safe_name}", "filename": safe_name}


@app.post("/api/products")
def create_product(body: ProductCreateRequest) -> dict[str, Any]:
    title = body.title.strip()
    if not title:
        raise HTTPException(status_code=400, detail="Product title is required")
    dept = body.department if body.department in ("women", "men", "kids-baby", "home", "gifts", "sale") else "women"
    conn = get_conn()
    try:
        max_slot = conn.execute("SELECT COALESCE(MAX(slot_number), 156) FROM products").fetchone()[0]
        slot_num = int(max_slot) + 1
        pid = f"custom-{dept}-{uuid.uuid4().hex[:6]}"
        sku = f"MS-{dept[:3].upper()}-{2000 + slot_num}"
        conn.execute(
            """
            INSERT INTO products (
              id, sku, slot_number, title, collection, department, subcategory,
              price, original_price, stock, active, color_key, image,
              material_cert, style_tag, badge
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 1, ?, ?, ?, ?, ?)
            """,
            (
                pid,
                sku,
                slot_num,
                title,
                body.collection.strip() or "Maison Solène Collection",
                dept,
                body.subcategory.strip() or "New Arrivals",
                float(body.price),
                int(body.stock),
                body.colorKey.strip() or "navy",
                body.image.strip() or "/images/studio/01_women_sweater.jpg",
                body.materialCert.strip() or "Certified Organic Natural Fiber",
                body.styleTag.strip() or "New Arrival",
                body.badge.strip(),
            ),
        )
        _record_audit(conn, "Admin (Kho & SP)", f"Thêm sản phẩm mới: {title}", sku)
        created_row = conn.execute("SELECT * FROM products WHERE id = ?", (pid,)).fetchone()
        if created_row:
            upsert_single_document(conn, "product", pid, build_product_doc_text(created_row))
        conn.commit()
        return {
            "product": {
                "id": pid,
                "sku": sku,
                "slotNumber": slot_num,
                "title": title,
                "collection": body.collection.strip() or "Maison Solène Collection",
                "department": dept,
                "subcategory": body.subcategory.strip() or "New Arrivals",
                "price": float(body.price),
                "originalPrice": 0.0,
                "stock": int(body.stock),
                "active": True,
                "colorKey": body.colorKey.strip() or "navy",
                "image": body.image.strip() or "/images/studio/01_women_sweater.jpg",
                "materialCert": body.materialCert.strip() or "Certified Organic Natural Fiber",
                "styleTag": body.styleTag.strip() or "New Arrival",
                "badge": body.badge.strip(),
            }
        }
    finally:
        conn.close()


@app.delete("/api/products/{slot_id}")
def delete_product(slot_id: str) -> dict[str, Any]:
    conn = get_conn()
    try:
        existing = conn.execute("SELECT sku, title FROM products WHERE id = ?", (slot_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Product not found")
        conn.execute("DELETE FROM products WHERE id = ?", (slot_id,))
        delete_single_document(conn, "product", slot_id)
        _record_audit(conn, "Admin (Kho & SP)", f"Xóa sản phẩm: {existing['title']}", existing["sku"])
        conn.commit()
        return {"deleted": True, "id": slot_id}
    finally:
        conn.close()


@app.patch("/api/products/{slot_id}")
def patch_product(slot_id: str, body: ProductPatchRequest) -> dict[str, Any]:
    conn = get_conn()
    try:
        existing = conn.execute("SELECT * FROM products WHERE id = ?", (slot_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Product not found")
        new_price = float(body.price) if body.price is not None else float(existing["price"])
        new_stock = max(0, int(body.stock)) if body.stock is not None else int(existing["stock"])
        new_active = (1 if body.active else 0) if body.active is not None else int(existing["active"])
        new_title = body.title.strip() if body.title and body.title.strip() else str(existing["title"])
        new_image = body.image.strip() if body.image and body.image.strip() else str(existing["image"])
        conn.execute(
            "UPDATE products SET title = ?, image = ?, price = ?, stock = ?, active = ? WHERE id = ?",
            (new_title, new_image, new_price, new_stock, new_active, slot_id),
        )
        if new_active:
            updated_row = conn.execute("SELECT * FROM products WHERE id = ?", (slot_id,)).fetchone()
            if updated_row:
                upsert_single_document(conn, "product", slot_id, build_product_doc_text(updated_row))
        else:
            delete_single_document(conn, "product", slot_id)
        changed = [
            k
            for k, v in (
                ("title", body.title),
                ("image", body.image),
                ("price", body.price),
                ("stock", body.stock),
                ("active", body.active),
            )
            if v is not None
        ]
        _record_audit(conn, "Admin (Kho & SP)", f"Cập nhật sản phẩm ({', '.join(changed)})", slot_id)
        conn.commit()
        return {
            "id": slot_id,
            "title": new_title,
            "image": new_image,
            "price": new_price,
            "stock": new_stock,
            "active": bool(new_active),
        }
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Orders & Multi-Payment Routes
# ---------------------------------------------------------------------------

@app.get("/api/orders")
def list_orders() -> dict[str, Any]:
    conn = get_conn()
    try:
        orders = _serialize_orders(conn)
        return {"count": len(orders), "orders": orders}
    finally:
        conn.close()


@app.post("/api/orders")
def create_order(body: CreateOrderRequest) -> dict[str, Any]:
    conn = get_conn()
    try:
        existing_cnt = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
        order_id = body.id or f"#MS-2026-{1043 + existing_cnt}"
        # Ensure unique ID
        while conn.execute("SELECT 1 FROM orders WHERE id = ?", (order_id,)).fetchone():
            existing_cnt += 1
            order_id = f"#MS-2026-{1043 + existing_cnt}"

        subtotal = round(sum(it.price * it.quantity for it in body.items), 2)
        discount = max(0.0, round(float(body.discountAmount or 0.0), 2))
        total = max(0.0, round(subtotal - discount + body.deliveryCost, 2))
        paid = 0 if body.paymentCategory == "cod" else 1
        ts = now_str()

        if body.promoCode:
            clean_promo = body.promoCode.strip().upper()
            conn.execute(
                "UPDATE promo_codes SET usage_count = usage_count + 1 WHERE UPPER(code) = ? AND active = 1",
                (clean_promo,),
            )

        conn.execute(
            """
            INSERT INTO orders (
              id, customer_name, customer_email, city, status,
              payment_category, payment_label, paid, delivery_method,
              delivery_cost, subtotal, total, device, created_at
            ) VALUES (?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                order_id,
                body.customerName.strip() or "Guest Client",
                body.customerEmail.strip() or "guest@maisonsolene.com",
                body.city.strip() or "TP. Hồ Chí Minh",
                body.paymentCategory,
                body.paymentLabel,
                paid,
                body.deliveryMethod,
                body.deliveryCost,
                subtotal,
                total,
                body.device,
                ts,
            ),
        )
        for it in body.items:
            conn.execute(
                """
                INSERT INTO order_items (
                  order_id, slot_id, sku, title, department, price, size, color_label, quantity, image
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (order_id, it.slotId, it.sku, it.title, it.department, it.price, it.size, it.colorLabel, it.quantity, it.image),
            )
            # Decrement inventory in SQLite safely
            conn.execute(
                "UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?",
                (max(1, it.quantity), it.slotId),
            )

        conn.execute(
            "INSERT INTO analytics_events (event_type, slot_id, device, metadata_json, created_at) VALUES ('purchase', ?, ?, ?, ?)",
            (body.items[0].slotId if body.items else None, body.device, json.dumps({"orderId": order_id, "total": total}), ts),
        )
        _record_audit(conn, "Storefront Checkout", f"Đơn hàng mới ({body.paymentLabel})", order_id)
        conn.commit()

        created = next(o for o in _serialize_orders(conn) if o["id"] == order_id)
        return {"order": created}
    finally:
        conn.close()


@app.patch("/api/orders/status")
def patch_order_status_body(body: OrderStatusPatchRequest) -> dict[str, Any]:
    if not body.orderId:
        raise HTTPException(status_code=400, detail="orderId is required")
    return _update_order_status_impl(body.orderId, body.status)


@app.patch("/api/orders/{order_id}/status")
def patch_order_status_path(order_id: str, body: OrderStatusPatchRequest) -> dict[str, Any]:
    normalized = order_id if order_id.startswith("#") else f"#{order_id}"
    return _update_order_status_impl(normalized, body.status)


def _update_order_status_impl(order_id: str, status: str) -> dict[str, Any]:
    valid = {"pending", "packing", "shipping", "completed", "cancelled", "returned"}
    if status not in valid:
        raise HTTPException(status_code=400, detail=f"Invalid order status: {status}")
    conn = get_conn()
    try:
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Order not found")
        paid = 1 if status == "completed" else int(row["paid"])
        conn.execute("UPDATE orders SET status = ?, paid = ? WHERE id = ?", (status, paid, order_id))
        _record_audit(conn, "Admin (Super Admin)", f"Cập nhật trạng thái đơn → {status}", order_id)
        conn.commit()
        return {"orderId": order_id, "status": status, "paid": bool(paid)}
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# AI Customer Care, Human Handoff, RAG Knowledge Base & AI Business Copilot
# ---------------------------------------------------------------------------

@app.get("/api/ai/conversations")
def list_ai_conversations() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {"conversations": _serialize_conversations(conn)}
    finally:
        conn.close()


@app.post("/api/ai/chat")
def ai_customer_chat(body: AiChatRequest) -> dict[str, Any]:
    clean = body.message.strip()
    if not clean:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    conn = get_conn()
    try:
        res = handle_customer_ai_chat(
            conn,
            clean,
            language=body.language,
            current_slot_id=body.currentSlotId,
        )
        conv_id = body.conversationId or "conv-live-guest"
        now_hm = _time_hm()

        existing = conn.execute("SELECT * FROM ai_conversations WHERE id = ?", (conv_id,)).fetchone()
        next_status = "needs-human" if res["escalate"] else (existing["status"] if existing else "ai-resolved")
        if not existing:
            conn.execute(
                "INSERT INTO ai_conversations VALUES (?, ?, ?, ?, ?, ?)",
                (
                    conv_id,
                    "Khách Truy Cập Hiện Tại" if body.language == "vi" else "Current Storefront Guest",
                    "guest@maisonsolene.com",
                    res["intent"],
                    next_status,
                    now_hm,
                ),
            )
        else:
            conn.execute(
                "UPDATE ai_conversations SET intent = ?, status = ?, updated_at = ? WHERE id = ?",
                (res["intent"], next_status, now_hm, conv_id),
            )

        ts_ms = int(time.time() * 1000)
        nonce = uuid.uuid4().hex[:6]
        user_msg_id = f"u-{ts_ms}-{nonce}"
        ai_msg_id = f"a-{ts_ms}-{nonce}"
        conn.execute(
            "INSERT INTO ai_messages VALUES (?, ?, 'customer', ?, NULL, ?)",
            (user_msg_id, conv_id, clean, now_hm),
        )
        sug_json = json.dumps(res["suggestions"], ensure_ascii=False) if res["suggestions"] else None
        conn.execute(
            "INSERT INTO ai_messages VALUES (?, ?, 'ai', ?, ?, ?)",
            (ai_msg_id, conv_id, res["text"], sug_json, now_hm),
        )
        conn.commit()

        conv = next(c for c in _serialize_conversations(conn) if c["id"] == conv_id)
        return {
            "conversation": conv,
            "reply": res["text"],
            "intent": res["intent"],
            "escalate": res["escalate"],
            "suggestions": res["suggestions"],
            "engine": res["engine"],
            "ragSources": res.get("ragSources", []),
        }
    finally:
        conn.close()


@app.post("/api/ai/copilot")
def ai_business_copilot(body: AiCopilotRequest) -> dict[str, Any]:
    if not body.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty")
    conn = get_conn()
    try:
        return handle_business_copilot(conn, body.question, language=body.language)
    finally:
        conn.close()


@app.post("/api/ai/conversations/{conv_id}/reply")
def admin_agent_reply(conv_id: str, body: AgentReplyRequest) -> dict[str, Any]:
    clean = body.text.strip()
    if not clean:
        raise HTTPException(status_code=400, detail="Reply cannot be empty")
    conn = get_conn()
    try:
        existing = conn.execute("SELECT id FROM ai_conversations WHERE id = ?", (conv_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Conversation not found")
        now_hm = _time_hm()
        msg_id = f"ag-{int(time.time() * 1000)}-{uuid.uuid4().hex[:6]}"
        conn.execute(
            "INSERT INTO ai_messages VALUES (?, ?, 'agent', ?, NULL, ?)",
            (msg_id, conv_id, clean, now_hm),
        )
        conn.execute(
            "UPDATE ai_conversations SET status = 'human-replied', updated_at = ? WHERE id = ?",
            (now_hm, conv_id),
        )
        _record_audit(conn, "CSKH (Admin)", "Phản hồi tiếp quản hội thoại AI", conv_id)
        conn.commit()
        conv = next(c for c in _serialize_conversations(conn) if c["id"] == conv_id)
        return {"conversation": conv}
    finally:
        conn.close()


@app.patch("/api/ai/conversations/{conv_id}/status")
def patch_conversation_status(conv_id: str, body: ConversationStatusRequest) -> dict[str, Any]:
    if body.status not in ("ai-resolved", "needs-human", "human-replied"):
        raise HTTPException(status_code=400, detail="Invalid conversation status")
    conn = get_conn()
    try:
        cur = conn.execute("UPDATE ai_conversations SET status = ? WHERE id = ?", (body.status, conv_id))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Conversation not found")
        _record_audit(conn, "CSKH (Admin)", f"Đổi trạng thái hội thoại → {body.status}", conv_id)
        conn.commit()
        return {"id": conv_id, "status": body.status}
    finally:
        conn.close()


@app.get("/api/knowledge")
def list_knowledge() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {"rules": _serialize_knowledge(conn)}
    finally:
        conn.close()


@app.post("/api/knowledge")
def create_knowledge(body: KnowledgeCreateRequest) -> dict[str, Any]:
    conn = get_conn()
    try:
        rule_id = f"kb-{int(time.time() * 1000)}-{uuid.uuid4().hex[:6]}"
        topic_vi = body.topicVi.strip()
        content_vi = body.contentVi.strip()
        topic_en = (body.topicEn or topic_vi).strip()
        content_en = (body.contentEn or content_vi).strip()
        conn.execute(
            "INSERT INTO ai_knowledge_rules VALUES (?, ?, ?, ?, ?, 1)",
            (rule_id, topic_en, topic_vi, content_en, content_vi),
        )
        upsert_single_document(
            conn,
            "knowledge",
            rule_id,
            build_knowledge_doc_text(
                {
                    "topic_en": topic_en,
                    "topic_vi": topic_vi,
                    "content_en": content_en,
                    "content_vi": content_vi,
                }
            ),
        )
        _record_audit(conn, "Admin (AI RAG)", "Thêm tri thức mới cho Chatbot AI", topic_vi)
        conn.commit()
        return {
            "rule": {
                "id": rule_id,
                "topicEn": topic_en,
                "topicVi": topic_vi,
                "contentEn": content_en,
                "contentVi": content_vi,
                "enabled": True,
            }
        }
    finally:
        conn.close()


@app.patch("/api/knowledge/{rule_id}/toggle")
def toggle_knowledge(rule_id: str) -> dict[str, Any]:
    conn = get_conn()
    try:
        row = conn.execute("SELECT enabled FROM ai_knowledge_rules WHERE id = ?", (rule_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Knowledge rule not found")
        next_val = 0 if int(row["enabled"]) else 1
        conn.execute("UPDATE ai_knowledge_rules SET enabled = ? WHERE id = ?", (next_val, rule_id))
        _record_audit(conn, "Admin (AI RAG)", "Bật/tắt quy tắc kho tri thức AI", rule_id)
        conn.commit()
        return {"id": rule_id, "enabled": bool(next_val)}
    finally:
        conn.close()


# ---------------------------------------------------------------------------
# Promos, Abandoned Carts, Reviews, Appointments, Events & Audit Routes
# ---------------------------------------------------------------------------

@app.get("/api/promos")
def list_promos() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {"promos": _serialize_promos(conn)}
    finally:
        conn.close()


@app.get("/api/promos/validate")
def validate_promo(code: str = Query(...)) -> dict[str, Any]:
    clean = code.strip().upper()
    conn = get_conn()
    try:
        row = conn.execute("SELECT * FROM promo_codes WHERE UPPER(code) = ?", (clean,)).fetchone()
        if not row or not int(row["active"]) or int(row["usage_count"]) >= int(row["max_uses"]):
            return {"valid": False, "code": clean, "discountPct": 0}
        return {"valid": True, "code": row["code"], "discountPct": int(row["discount_pct"])}
    finally:
        conn.close()


@app.post("/api/promos")
def create_promo(body: PromoCreateRequest) -> dict[str, Any]:
    clean = body.code.strip().upper()
    conn = get_conn()
    try:
        conn.execute(
            """
            INSERT OR REPLACE INTO promo_codes (code, discount_pct, usage_count, max_uses, expires_at, active)
            VALUES (?, ?, 0, ?, ?, 1)
            """,
            (clean, body.discountPct, body.maxUses, body.expiresAt),
        )
        _record_audit(conn, "Admin (Khuyến Mãi)", f"Tạo mã giảm giá -{body.discountPct}%", clean)
        conn.commit()
        return {
            "promo": {
                "code": clean,
                "discountPct": body.discountPct,
                "usageCount": 0,
                "maxUses": body.maxUses,
                "expiresAt": body.expiresAt,
                "active": True,
            }
        }
    finally:
        conn.close()


@app.patch("/api/promos/{code}/toggle")
def toggle_promo(code: str) -> dict[str, Any]:
    clean = code.strip().upper()
    conn = get_conn()
    try:
        row = conn.execute("SELECT active FROM promo_codes WHERE UPPER(code) = ?", (clean,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Promo not found")
        next_val = 0 if int(row["active"]) else 1
        conn.execute("UPDATE promo_codes SET active = ? WHERE UPPER(code) = ?", (next_val, clean))
        _record_audit(conn, "Admin (Khuyến Mãi)", "Bật/tắt mã giảm giá", clean)
        conn.commit()
        return {"code": clean, "active": bool(next_val)}
    finally:
        conn.close()


@app.patch("/api/abandoned-carts/{cart_id}/remind")
def remind_abandoned_cart(cart_id: str) -> dict[str, Any]:
    conn = get_conn()
    try:
        cur = conn.execute("UPDATE abandoned_carts SET reminded = 1 WHERE id = ?", (cart_id,))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Abandoned cart not found")
        _record_audit(conn, "AI Marketing", "Gửi email nhắc giỏ hàng kèm mã SOLENE10", cart_id)
        conn.commit()
        return {"id": cart_id, "reminded": True}
    finally:
        conn.close()


@app.post("/api/reviews")
def create_review(body: ReviewCreateRequest) -> dict[str, Any]:
    comment = body.comment.strip()
    author = body.author.strip() or "Khách Hàng Maison Solène"
    if not comment:
        raise HTTPException(status_code=400, detail="Review comment is required")
    conn = get_conn()
    try:
        rev_id = f"rev-{int(time.time() * 1000)}-{uuid.uuid4().hex[:5]}"
        date_str = datetime.now().strftime("%Y-%m-%d")
        conn.execute(
            "INSERT INTO reviews VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')",
            (rev_id, body.slotId, body.productTitle, author, int(body.rating), comment, date_str),
        )
        _record_audit(conn, author, f"Gửi đánh giá {body.rating}★ chờ duyệt", body.slotId)
        conn.commit()
        return {
            "review": {
                "id": rev_id,
                "slotId": body.slotId,
                "productTitle": body.productTitle,
                "author": author,
                "rating": int(body.rating),
                "comment": comment,
                "date": date_str,
                "status": "pending",
            }
        }
    finally:
        conn.close()


@app.patch("/api/reviews/{review_id}")
def patch_review(review_id: str, body: ReviewStatusRequest) -> dict[str, Any]:
    if body.status not in ("approved", "pending", "hidden"):
        raise HTTPException(status_code=400, detail="Invalid review status")
    conn = get_conn()
    try:
        cur = conn.execute("UPDATE reviews SET status = ? WHERE id = ?", (body.status, review_id))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Review not found")
        _record_audit(conn, "Admin (CSKH)", f"Duyệt đánh giá → {body.status}", review_id)
        conn.commit()
        return {"id": review_id, "status": body.status}
    finally:
        conn.close()


@app.post("/api/appointments")
def create_appointment(body: AppointmentCreateRequest) -> dict[str, Any]:
    name = body.customerName.strip()
    if not name or not body.boutique.strip() or not body.date.strip():
        raise HTTPException(status_code=400, detail="Missing required appointment fields")
    conn = get_conn()
    try:
        apt_id = f"apt-{int(time.time() * 1000)}-{uuid.uuid4().hex[:5]}"
        srv_en = body.serviceEn.strip() or "Private Styling Consultation"
        srv_vi = (body.serviceVi or srv_en).strip()
        conn.execute(
            "INSERT INTO appointments VALUES (?, ?, ?, ?, ?, ?, 'pending')",
            (apt_id, name, body.boutique.strip(), body.date.strip(), srv_en, srv_vi),
        )
        _record_audit(conn, name, f"Đặt lịch hẹn thử đồ tại {body.boutique.strip()}", apt_id)
        conn.commit()
        return {
            "appointment": {
                "id": apt_id,
                "customerName": name,
                "boutique": body.boutique.strip(),
                "date": body.date.strip(),
                "serviceEn": srv_en,
                "serviceVi": srv_vi,
                "status": "pending",
            }
        }
    finally:
        conn.close()


@app.patch("/api/appointments/{apt_id}")
def patch_appointment(apt_id: str, body: AppointmentStatusRequest) -> dict[str, Any]:
    if body.status not in ("confirmed", "pending", "completed"):
        raise HTTPException(status_code=400, detail="Invalid appointment status")
    conn = get_conn()
    try:
        cur = conn.execute("UPDATE appointments SET status = ? WHERE id = ?", (body.status, apt_id))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Appointment not found")
        _record_audit(conn, "Admin (Boutique)", f"Cập nhật lịch hẹn → {body.status}", apt_id)
        conn.commit()
        return {"id": apt_id, "status": body.status}
    finally:
        conn.close()


@app.post("/api/events")
def track_event(body: AnalyticsEventRequest) -> dict[str, Any]:
    conn = get_conn()
    try:
        conn.execute(
            "INSERT INTO analytics_events (event_type, slot_id, device, metadata_json, created_at) VALUES (?, ?, ?, ?, ?)",
            (
                body.eventType,
                body.slotId,
                body.device,
                json.dumps(body.metadata, ensure_ascii=False) if body.metadata else None,
                now_str(),
            ),
        )
        conn.commit()
        return {"recorded": True}
    finally:
        conn.close()


@app.get("/api/audit")
def list_audit() -> dict[str, Any]:
    conn = get_conn()
    try:
        return {"logs": _serialize_audit_logs(conn)}
    finally:
        conn.close()
