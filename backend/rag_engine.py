"""Hybrid Vector + SQL RAG Engine for Maison Solène.

Combines:
1. Dense semantic vector embeddings via Google Gemini (`gemini-embedding-001`, 256d Matryoshka)
   persisted in SQLite `rag_embeddings`, with a deterministic 256-dim local hashed n-gram
   vector fallback when offline or without an API key.
2. Cosine similarity retrieval fused with lexical token overlap and strict SQL metadata filters
   (active inventory, stock > 0, department, and price constraints).
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import re
import sqlite3
import time
import urllib.error
import urllib.request
from datetime import datetime
from typing import Any, Optional

EMBEDDING_MODEL = os.environ.get("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001").strip() or "gemini-embedding-001"
VECTOR_DIM = 256
LOCAL_FALLBACK_MODEL = "local-tfidf-256"

# Lightweight in-memory query vector cache to keep repeated queries instantaneous
_QUERY_VEC_CACHE: dict[tuple[str, str], list[float]] = {}

_DEPT_SEMANTICS = {
    "women": "women nữ thời trang nữ ladies feminine quý cô thanh lịch",
    "men": "men nam thời trang nam gentlemen quý ông lịch lãm",
    "kids-baby": "kids baby trẻ em bé trai bé gái thiếu nhi em bé",
    "home": "home nội thất nhà cửa phòng ngủ chăn ga gối nến thơm trang trí",
    "gifts": "gifts quà tặng hộp quà gift box tặng người yêu tặng mẹ tặng sếp dịp lễ sinh nhật",
    "sale": "sale ưu đãi giảm giá tiết kiệm khuyến mãi",
}

_SUB_SEMANTICS = {
    "sweaters": "sweater áo len cashmere giữ ấm mùa đông trời lạnh se lạnh đà lạt thu đông",
    "jackets": "jacket coat blazer trench overcoat áo khoác áo măng tô áo vest công sở giữ ấm lạnh",
    "dresses": "dress váy đầm đi tiệc dạ hội công sở thanh lịch hẹn hò",
    "shirts": "shirt blouse oxford áo sơ mi công sở văn phòng đi làm lịch sự",
    "polos": "polo áo polo cổ bẻ lịch sự dạo phố cuối tuần golf smart casual",
    "pants": "pants trousers chino quần âu quần tây quần dài công sở",
    "skirts": "skirt chân váy nữ tính công sở",
    "bags": "bag handbag tote túi xách da phụ kiện cầm tay",
    "shoes": "shoes loafer boot chelsea giày lười giày da bốt",
    "accessories": "scarf belt wallet khăn lụa khăn len thắt lưng ví da phụ kiện",
    "fragrance": "perfume fragrance nước hoa hương thơm quà tặng",
}


def _now_str() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def _api_key() -> str:
    return os.environ.get("GEMINI_API_KEY", "").strip()


def _embedding_model_name() -> str:
    return os.environ.get("GEMINI_EMBEDDING_MODEL", EMBEDDING_MODEL).strip() or "gemini-embedding-001"


def _normalize(vec: list[float]) -> list[float]:
    norm = math.sqrt(sum(v * v for v in vec))
    if norm <= 1e-12:
        return vec
    return [round(v / norm, 6) for v in vec]


def cosine_similarity(a: list[float], b: list[float]) -> float:
    if not a or not b or len(a) != len(b):
        return 0.0
    return sum(x * y for x, y in zip(a, b))


def _tokenize(text: str) -> list[str]:
    return re.findall(r"[0-9a-zA-ZÀ-ỹ]+", text.lower())


def _local_embed(text: str, dim: int = VECTOR_DIM) -> list[float]:
    """Deterministic 256-dim hashed word + char-trigram vector (works offline & in CI)."""
    vec = [0.0] * dim
    tokens = _tokenize(text)
    if not tokens:
        return vec
    for tok in tokens:
        h = int(hashlib.blake2b(tok.encode("utf-8"), digest_size=8).hexdigest(), 16)
        idx = h % dim
        sign = 1.0 if ((h >> 8) & 1) == 0 else -1.0
        vec[idx] += sign * 2.0
        if len(tok) >= 4:
            for i in range(len(tok) - 2):
                tri = tok[i : i + 3]
                th = int(hashlib.blake2b(tri.encode("utf-8"), digest_size=8).hexdigest(), 16)
                t_idx = th % dim
                t_sign = 1.0 if ((th >> 8) & 1) == 0 else -1.0
                vec[t_idx] += t_sign * 0.45
    return _normalize(vec)


def _gemini_embed_single(text: str, task_type: str = "RETRIEVAL_QUERY") -> Optional[list[float]]:
    key = _api_key()
    if not key:
        return None
    model = _embedding_model_name()
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:embedContent?key={key}"
    payload = {
        "model": f"models/{model}",
        "content": {"parts": [{"text": text[:2000]}]},
        "taskType": task_type,
        "outputDimensionality": VECTOR_DIM,
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        vals = data.get("embedding", {}).get("values")
        if isinstance(vals, list) and len(vals) == VECTOR_DIM:
            return _normalize([float(v) for v in vals])
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, ValueError, KeyError):
        return None
    return None


def _gemini_embed_chunk(chunk: list[str], task_type: str = "RETRIEVAL_DOCUMENT") -> tuple[Optional[list[list[float]]], int]:
    """Embed up to 80 texts via Gemini batchEmbedContents; returns (vectors_or_None, http_status)."""
    key = _api_key()
    if not key or not chunk:
        return None, 0
    model = _embedding_model_name()
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:batchEmbedContents?key={key}"
    payload = {
        "requests": [
            {
                "model": f"models/{model}",
                "content": {"parts": [{"text": t[:2000]}]},
                "taskType": task_type,
                "outputDimensionality": VECTOR_DIM,
            }
            for t in chunk
        ]
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        embs = data.get("embeddings", [])
        if len(embs) != len(chunk):
            return None, 500
        vecs: list[list[float]] = []
        for item in embs:
            vals = item.get("values")
            if not isinstance(vals, list) or len(vals) != VECTOR_DIM:
                return None, 500
            vecs.append(_normalize([float(v) for v in vals]))
        return vecs, 200
    except urllib.error.HTTPError as exc:
        return None, exc.code
    except (urllib.error.URLError, TimeoutError, ValueError, KeyError):
        return None, 0


def build_product_doc_text(row: sqlite3.Row | dict[str, Any]) -> str:
    dept = str(row["department"] or "").lower()
    sub = str(row["subcategory"] or "").lower()
    dept_hint = _DEPT_SEMANTICS.get(dept, dept)
    sub_hint = _SUB_SEMANTICS.get(sub, sub)
    price_usd = float(row["price"])
    price_vnd = int(round(price_usd * 26000))
    return (
        f"Product: {row['title']} | Collection: {row['collection']} | SKU: {row['sku']} | "
        f"Department: {dept_hint} | Category: {sub_hint} | Color: {row['color_key']} | "
        f"Material: {row['material_cert']} | Style: {row['style_tag']} | "
        f"Price: ${price_usd:.0f} ({price_vnd:,} VND)"
    )


def build_knowledge_doc_text(row: sqlite3.Row | dict[str, Any]) -> str:
    return (
        f"Policy Topic: {row['topic_vi']} / {row['topic_en']} | "
        f"Details VI: {row['content_vi']} | Details EN: {row['content_en']}"
    )


def _content_hash(text: str, model: str) -> str:
    return hashlib.sha256(f"{model}::{text}".encode("utf-8")).hexdigest()[:24]


def ensure_rag_table(conn: sqlite3.Connection) -> None:
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS rag_embeddings (
          doc_id TEXT PRIMARY KEY,
          doc_type TEXT NOT NULL,
          ref_id TEXT NOT NULL,
          content_hash TEXT NOT NULL,
          text_preview TEXT NOT NULL,
          model TEXT NOT NULL,
          dimensions INTEGER NOT NULL,
          vector_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
        """
    )


def sync_rag_index(
    conn: sqlite3.Connection,
    force_rebuild: bool = False,
    use_remote: bool = True,
    wait_on_rate_limit: bool = False,
) -> dict[str, Any]:
    """Incrementally index all active products and knowledge rules into SQLite `rag_embeddings`."""
    ensure_rag_table(conn)
    prefer_gemini = use_remote and bool(_api_key())
    target_model = _embedding_model_name() if prefer_gemini else LOCAL_FALLBACK_MODEL

    kb_rows = conn.execute("SELECT * FROM ai_knowledge_rules").fetchall()
    product_rows = conn.execute("SELECT * FROM products WHERE active = 1").fetchall()

    # Index knowledge rules FIRST so policies always get Gemini embeddings first
    desired_docs: list[tuple[str, str, str, str]] = []
    for r in kb_rows:
        txt = build_knowledge_doc_text(r)
        desired_docs.append((f"knowledge:{r['id']}", "knowledge", str(r["id"]), txt))
    for r in product_rows:
        txt = build_product_doc_text(r)
        desired_docs.append((f"product:{r['id']}", "product", str(r["id"]), txt))

    desired_ids = {d[0] for d in desired_docs}
    existing_rows = conn.execute("SELECT doc_id, content_hash, model FROM rag_embeddings").fetchall()
    existing_map = {str(r["doc_id"]): (str(r["content_hash"]), str(r["model"])) for r in existing_rows}

    # Prune deleted / deactivated docs
    stale_ids = [did for did in existing_map if did not in desired_ids]
    if stale_ids:
        conn.executemany("DELETE FROM rag_embeddings WHERE doc_id = ?", [(did,) for did in stale_ids])

    to_embed: list[tuple[str, str, str, str]] = []
    for doc_id, doc_type, ref_id, text in desired_docs:
        h = _content_hash(text, target_model)
        prev = existing_map.get(doc_id)
        if force_rebuild or not prev or prev[0] != h or prev[1] != target_model:
            to_embed.append((doc_id, doc_type, ref_id, text))

    embedded_now = 0
    if to_embed:
        chunk_size = 80
        remote_blocked = False
        for start in range(0, len(to_embed), chunk_size):
            batch_docs = to_embed[start : start + chunk_size]
            batch_texts = [d[3] for d in batch_docs]
            vectors: Optional[list[list[float]]] = None
            used_model = target_model

            if prefer_gemini and not remote_blocked:
                vectors, http_code = _gemini_embed_chunk(batch_texts, task_type="RETRIEVAL_DOCUMENT")
                if vectors is None and http_code == 429 and wait_on_rate_limit:
                    time.sleep(62)
                    vectors, http_code = _gemini_embed_chunk(batch_texts, task_type="RETRIEVAL_DOCUMENT")
                if vectors is None and http_code in (401, 403, 429):
                    remote_blocked = True

            if vectors is None:
                used_model = LOCAL_FALLBACK_MODEL
                vectors = [_local_embed(t) for t in batch_texts]

            ts = _now_str()
            conn.executemany(
                """
                INSERT INTO rag_embeddings (
                  doc_id, doc_type, ref_id, content_hash, text_preview, model, dimensions, vector_json, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(doc_id) DO UPDATE SET
                  content_hash = excluded.content_hash,
                  text_preview = excluded.text_preview,
                  model = excluded.model,
                  dimensions = excluded.dimensions,
                  vector_json = excluded.vector_json,
                  updated_at = excluded.updated_at
                """,
                [
                    (
                        doc_id,
                        doc_type,
                        ref_id,
                        _content_hash(text, used_model),
                        text[:240],
                        used_model,
                        VECTOR_DIM,
                        json.dumps(vec),
                        ts,
                    )
                    for (doc_id, doc_type, ref_id, text), vec in zip(batch_docs, vectors)
                ],
            )
            conn.commit()
            embedded_now += len(batch_docs)
    elif stale_ids:
        conn.commit()

    status = get_rag_status(conn)
    status["reindexedCount"] = embedded_now
    return status


def upsert_single_document(conn: sqlite3.Connection, doc_type: str, ref_id: str, text: str) -> None:
    """Upsert a single product or knowledge rule vector immediately on Admin CRUD."""
    ensure_rag_table(conn)
    doc_id = f"{doc_type}:{ref_id}"
    vec = _gemini_embed_single(text, task_type="RETRIEVAL_DOCUMENT")
    model = _embedding_model_name() if vec is not None else LOCAL_FALLBACK_MODEL
    if vec is None:
        vec = _local_embed(text)
    conn.execute(
        """
        INSERT INTO rag_embeddings (
          doc_id, doc_type, ref_id, content_hash, text_preview, model, dimensions, vector_json, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(doc_id) DO UPDATE SET
          content_hash = excluded.content_hash,
          text_preview = excluded.text_preview,
          model = excluded.model,
          dimensions = excluded.dimensions,
          vector_json = excluded.vector_json,
          updated_at = excluded.updated_at
        """,
        (
            doc_id,
            doc_type,
            ref_id,
            _content_hash(text, model),
            text[:240],
            model,
            VECTOR_DIM,
            json.dumps(vec),
            _now_str(),
        ),
    )


def delete_single_document(conn: sqlite3.Connection, doc_type: str, ref_id: str) -> None:
    ensure_rag_table(conn)
    conn.execute("DELETE FROM rag_embeddings WHERE doc_id = ?", (f"{doc_type}:{ref_id}",))


def get_rag_status(conn: sqlite3.Connection) -> dict[str, Any]:
    ensure_rag_table(conn)
    rows = conn.execute(
        "SELECT doc_type, model, COUNT(*) AS cnt, MAX(updated_at) AS last_at FROM rag_embeddings GROUP BY doc_type, model"
    ).fetchall()
    product_vectors = 0
    knowledge_vectors = 0
    models_seen: set[str] = set()
    last_updated = ""
    for r in rows:
        cnt = int(r["cnt"])
        if r["doc_type"] == "product":
            product_vectors += cnt
        elif r["doc_type"] == "knowledge":
            knowledge_vectors += cnt
        models_seen.add(str(r["model"]))
        if str(r["last_at"] or "") > last_updated:
            last_updated = str(r["last_at"] or "")

    primary_model = (
        _embedding_model_name()
        if _embedding_model_name() in models_seen
        else (next(iter(models_seen)) if models_seen else LOCAL_FALLBACK_MODEL)
    )
    return {
        "hybridMode": "SQL + Vector Cosine RAG",
        "embeddingModel": primary_model,
        "dimensions": VECTOR_DIM,
        "totalVectors": product_vectors + knowledge_vectors,
        "productVectors": product_vectors,
        "knowledgeVectors": knowledge_vectors,
        "lastIndexedAt": last_updated or _now_str(),
    }


def _embed_query_for_model(query: str, index_model: str) -> list[float]:
    cache_key = (index_model, query.strip().lower())
    if cache_key in _QUERY_VEC_CACHE:
        return _QUERY_VEC_CACHE[cache_key]

    vec: Optional[list[float]] = None
    if index_model != LOCAL_FALLBACK_MODEL and _api_key():
        vec = _gemini_embed_single(query, task_type="RETRIEVAL_QUERY")
    if vec is None:
        vec = _local_embed(query)

    if len(_QUERY_VEC_CACHE) > 256:
        _QUERY_VEC_CACHE.clear()
    _QUERY_VEC_CACHE[cache_key] = vec
    return vec


def _lexical_overlap(query: str, doc_text: str) -> float:
    q_tokens = set(_tokenize(query))
    if not q_tokens:
        return 0.0
    d_tokens = set(_tokenize(doc_text))
    if not d_tokens:
        return 0.0
    hits = len(q_tokens & d_tokens)
    return hits / max(1, len(q_tokens))


def retrieve_knowledge_rules(
    conn: sqlite3.Connection,
    query: str,
    top_k: int = 4,
) -> list[dict[str, Any]]:
    """Hybrid Vector + Lexical retrieval over active `ai_knowledge_rules`."""
    ensure_rag_table(conn)
    rows = conn.execute(
        """
        SELECT k.*, e.vector_json, e.model, e.text_preview
        FROM ai_knowledge_rules k
        LEFT JOIN rag_embeddings e
          ON e.doc_type = 'knowledge' AND e.ref_id = k.id
        WHERE k.enabled = 1
        """
    ).fetchall()
    if not rows:
        return []

    # Auto-bootstrap index lazily if table was empty
    if all(r["vector_json"] is None for r in rows):
        sync_rag_index(conn, force_rebuild=False, use_remote=True)
        rows = conn.execute(
            """
            SELECT k.*, e.vector_json, e.model, e.text_preview
            FROM ai_knowledge_rules k
            LEFT JOIN rag_embeddings e
              ON e.doc_type = 'knowledge' AND e.ref_id = k.id
            WHERE k.enabled = 1
            """
        ).fetchall()

    has_remote = any(r["model"] and str(r["model"]) != LOCAL_FALLBACK_MODEL for r in rows)
    q_vec_local = _embed_query_for_model(query, LOCAL_FALLBACK_MODEL)
    q_vec_remote = _embed_query_for_model(query, _embedding_model_name()) if has_remote else q_vec_local

    scored: list[dict[str, Any]] = []
    for r in rows:
        doc_text = build_knowledge_doc_text(r)
        row_model = str(r["model"] or LOCAL_FALLBACK_MODEL)
        if r["vector_json"]:
            try:
                d_vec = json.loads(r["vector_json"])
            except ValueError:
                d_vec = _local_embed(doc_text)
                row_model = LOCAL_FALLBACK_MODEL
        else:
            d_vec = _local_embed(doc_text)
            row_model = LOCAL_FALLBACK_MODEL
        q_vec = q_vec_remote if row_model != LOCAL_FALLBACK_MODEL else q_vec_local
        sim = cosine_similarity(q_vec, d_vec) if len(d_vec) == len(q_vec) else 0.0
        lex = _lexical_overlap(query, doc_text)
        hybrid = round(max(0.0, 0.78 * sim + 0.22 * lex), 4)
        scored.append(
            {
                "row": r,
                "score": hybrid,
                "cosine": round(sim, 4),
                "model": row_model,
            }
        )

    scored.sort(key=lambda item: item["score"], reverse=True)
    return scored[:top_k]


def retrieve_products_hybrid(
    conn: sqlite3.Connection,
    query: str,
    limit: int = 3,
    dept_filter: Optional[str] = None,
    max_price: Optional[float] = None,
) -> list[dict[str, Any]]:
    """Hybrid Vector + SQL retrieval over in-stock `products` (SQL filters + Cosine Similarity)."""
    ensure_rag_table(conn)
    sql = """
        SELECT p.*, e.vector_json, e.model
        FROM products p
        LEFT JOIN rag_embeddings e
          ON e.doc_type = 'product' AND e.ref_id = p.id
        WHERE p.active = 1 AND p.stock > 0
    """
    params: list[Any] = []
    if dept_filter:
        sql += " AND p.department = ?"
        params.append(dept_filter)
    if max_price is not None:
        sql += " AND p.price <= ?"
        params.append(max_price)

    rows = conn.execute(sql, params).fetchall()
    if not rows:
        return []

    if all(r["vector_json"] is None for r in rows):
        sync_rag_index(conn, force_rebuild=False, use_remote=True)
        rows = conn.execute(sql, params).fetchall()

    has_remote = any(r["model"] and str(r["model"]) != LOCAL_FALLBACK_MODEL for r in rows)
    q_vec_local = _embed_query_for_model(query, LOCAL_FALLBACK_MODEL)
    q_vec_remote = _embed_query_for_model(query, _embedding_model_name()) if has_remote else q_vec_local

    scored: list[dict[str, Any]] = []
    for r in rows:
        doc_text = build_product_doc_text(r)
        row_model = str(r["model"] or LOCAL_FALLBACK_MODEL)
        if r["vector_json"]:
            try:
                d_vec = json.loads(r["vector_json"])
            except ValueError:
                d_vec = _local_embed(doc_text)
                row_model = LOCAL_FALLBACK_MODEL
        else:
            d_vec = _local_embed(doc_text)
            row_model = LOCAL_FALLBACK_MODEL
        q_vec = q_vec_remote if row_model != LOCAL_FALLBACK_MODEL else q_vec_local
        sim = cosine_similarity(q_vec, d_vec) if len(d_vec) == len(q_vec) else 0.0
        lex = _lexical_overlap(query, doc_text)
        studio_bonus = 0.03 if str(r["image"] or "").startswith("/images/studio/") else 0.0
        hybrid = round(max(0.0, 0.78 * sim + 0.22 * lex + studio_bonus), 4)
        scored.append(
            {
                "row": r,
                "score": hybrid,
                "cosine": round(sim, 4),
                "model": row_model,
            }
        )

    scored.sort(key=lambda item: item["score"], reverse=True)
    return scored[:limit]
