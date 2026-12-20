-- Maison Solène Luxury Storefront + AI Care & Business Analytics Schema
-- Compatible with SQLite (local dev) and PostgreSQL (production / Supabase)

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer', -- 'admin' | 'staff' | 'customer'
  city TEXT DEFAULT 'TP. Hồ Chí Minh',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  slot_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  collection TEXT NOT NULL,
  department TEXT NOT NULL,
  subcategory TEXT NOT NULL,
  price REAL NOT NULL,
  original_price REAL NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 15,
  active INTEGER NOT NULL DEFAULT 1,
  color_key TEXT NOT NULL,
  image TEXT NOT NULL,
  material_cert TEXT NOT NULL,
  style_tag TEXT NOT NULL,
  badge TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'TP. Hồ Chí Minh',
  status TEXT NOT NULL DEFAULT 'pending', -- pending | packing | shipping | completed | cancelled | returned
  payment_category TEXT NOT NULL,         -- card | cod | vietqr | ewallet | express
  payment_label TEXT NOT NULL,
  paid INTEGER NOT NULL DEFAULT 0,
  delivery_method TEXT NOT NULL,
  delivery_cost REAL NOT NULL DEFAULT 0,
  subtotal REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  device TEXT NOT NULL DEFAULT 'Mobile',  -- Mobile | Desktop
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  slot_id TEXT NOT NULL,
  sku TEXT NOT NULL,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  price REAL NOT NULL,
  size TEXT NOT NULL,
  color_label TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  image TEXT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ai_conversations (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  intent TEXT NOT NULL DEFAULT 'product-styling',
  status TEXT NOT NULL DEFAULT 'ai-resolved', -- ai-resolved | needs-human | human-replied
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  sender TEXT NOT NULL, -- customer | ai | agent
  text TEXT NOT NULL,
  suggestions_json TEXT,
  timestamp TEXT NOT NULL,
  FOREIGN KEY (conversation_id) REFERENCES ai_conversations(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ai_knowledge_rules (
  id TEXT PRIMARY KEY,
  topic_en TEXT NOT NULL,
  topic_vi TEXT NOT NULL,
  content_en TEXT NOT NULL,
  content_vi TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS promo_codes (
  code TEXT PRIMARY KEY,
  discount_pct INTEGER NOT NULL,
  usage_count INTEGER NOT NULL DEFAULT 0,
  max_uses INTEGER NOT NULL DEFAULT 500,
  expires_at TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS abandoned_carts (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  device TEXT NOT NULL DEFAULT 'Mobile',
  items_summary TEXT NOT NULL,
  cart_value REAL NOT NULL,
  abandoned_at TEXT NOT NULL,
  likely_reason_en TEXT NOT NULL,
  likely_reason_vi TEXT NOT NULL,
  reminded INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  slot_id TEXT NOT NULL,
  product_title TEXT NOT NULL,
  author TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' -- approved | pending | hidden
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  boutique TEXT NOT NULL,
  date TEXT NOT NULL,
  service_en TEXT NOT NULL,
  service_vi TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' -- confirmed | pending | completed
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL, -- view_item | search | wishlist | add_to_cart | checkout | purchase
  slot_id TEXT,
  device TEXT NOT NULL DEFAULT 'Mobile',
  metadata_json TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  timestamp TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rag_embeddings (
  doc_id TEXT PRIMARY KEY,
  doc_type TEXT NOT NULL,       -- 'product' | 'knowledge'
  ref_id TEXT NOT NULL,         -- products.id | ai_knowledge_rules.id
  content_hash TEXT NOT NULL,
  text_preview TEXT NOT NULL,
  model TEXT NOT NULL,          -- 'gemini-embedding-001' | 'local-tfidf-256'
  dimensions INTEGER NOT NULL,
  vector_json TEXT NOT NULL,    -- L2-normalized float vector stored as JSON
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rag_embeddings_type_ref
  ON rag_embeddings(doc_type, ref_id);
