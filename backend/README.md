# Maison Solène — Backend API, Database & AI Service (FastAPI + SQLite + Gemini 2.5 Flash)

## 1. Kiến trúc hệ thống
- **Framework:** FastAPI (`backend/main.py`), tài liệu OpenAPI/Swagger tự động tại `http://127.0.0.1:8000/docs`.
- **Cơ sở dữ liệu:** SQLite (`backend/maison_solene.db`, tự động khởi tạo từ `backend/schema.sql` tương thích PostgreSQL/Supabase) gồm **13 bảng quan hệ**:
  1. `users` (phân quyền `admin` / `staff` / `customer`, băm mật khẩu PBKDF2-SHA256 + JWT HS256)
  2. `products` (tự động nạp đủ **156 sản phẩm thật** từ `src/data/catalog521.ts`)
  3. `orders` & `order_items` (hỗ trợ 5 phương thức thanh toán: Card, COD, VietQR, Ví điện tử, Apple Pay/PayPal; tự động trừ tồn kho)
  4. `ai_conversations` & `ai_messages` (lưu lịch sử AI CSKH & chuyển tiếp nhân viên)
  5. `ai_knowledge_rules` (kho tri thức RAG động)
  6. `promo_codes`, `abandoned_carts`, `reviews`, `appointments`, `analytics_events`, `audit_logs`.
- **AI Engine (`backend/ai_service.py`):**
  - Kết nối trực tiếp **Google Gemini 2.5 Flash REST API** khi có `GEMINI_API_KEY` trong `backend/.env`.
  - Khi chưa đặt API Key, tự động chạy **Local RAG + SQL Engine** đảm bảo toàn bộ tính năng CSKH (tư vấn size, gợi ý sản phẩm từ 156 SKU, tra cứu đơn hàng, chuyển tiếp nhân viên) và **AI Business Copilot** hoạt động 100% ổn định ngay khi chấm bài/demo offline.

## 2. Chạy Backend tại máy cục bộ
```bash
uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8000
```

## 3. Kích hoạt Google Gemini 2.5 Flash thật (tùy chọn)
1. Sao chép file mẫu:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Lấy API key miễn phí tại https://aistudio.google.com/apikey và dán vào dòng `GEMINI_API_KEY=...` trong `backend/.env`.
3. Khởi động lại server `uvicorn` — thanh trạng thái trên `/admin` sẽ tự động chuyển sang **`Gemini 2.5 Flash Live`**.

## 4. Tài khoản quản trị mặc định (Demo)
- **Super Admin:** `admin@maisonsolene.com` / `Admin@2026`
- **Nhân viên CSKH:** `cskh@maisonsolene.com` / `Staff@2026`
- **Khách hàng:** `guest@maisonsolene.com` / `Client@2026`

## 5. Kiểm thử tự động
```bash
python3 -m unittest backend/test_backend.py -v
```
