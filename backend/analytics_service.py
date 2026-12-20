"""Real SQL Business Intelligence & Analytics queries for Maison Solène."""

from __future__ import annotations

import sqlite3
from typing import Any

DEPARTMENTS = ["women", "men", "kids-baby", "home", "gifts", "sale"]
PAYMENT_CATEGORIES = ["vietqr", "ewallet", "card", "cod", "express"]


def compute_business_analytics(conn: sqlite3.Connection) -> dict[str, Any]:
    """Compute live KPIs, department breakdown, payment mix, inventory risk, RFM, and funnel."""
    order_rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()
    active_orders = [r for r in order_rows if r["status"] not in ("cancelled", "returned")]

    total_revenue = round(sum(float(r["total"]) for r in active_orders), 2)
    total_orders = len(order_rows)
    active_count = len(active_orders)
    aov = round(total_revenue / active_count, 2) if active_count else 0.0
    mobile_count = sum(1 for r in order_rows if r["device"] == "Mobile")
    mobile_pct = round((mobile_count / total_orders) * 100) if total_orders else 0

    # Department revenue via SQL join
    dept_sql = conn.execute(
        """
        SELECT oi.department,
               COALESCE(SUM(oi.price * oi.quantity), 0) AS revenue,
               COALESCE(SUM(oi.quantity), 0) AS units
        FROM order_items oi
        JOIN orders o ON o.id = oi.order_id
        WHERE o.status NOT IN ('cancelled', 'returned')
        GROUP BY oi.department
        """
    ).fetchall()
    dept_map = {r["department"]: (round(float(r["revenue"]), 2), int(r["units"])) for r in dept_sql}
    revenue_by_dept = [
        {"department": d, "revenue": dept_map.get(d, (0.0, 0))[0], "units": dept_map.get(d, (0.0, 0))[1]}
        for d in DEPARTMENTS
    ]

    # 5 payment methods breakdown via SQL
    pay_sql = conn.execute(
        """
        SELECT payment_category,
               COUNT(*) AS count,
               COALESCE(SUM(total), 0) AS revenue
        FROM orders
        GROUP BY payment_category
        """
    ).fetchall()
    pay_map = {r["payment_category"]: (int(r["count"]), round(float(r["revenue"]), 2)) for r in pay_sql}
    payment_mix = [
        {
            "category": cat,
            "count": pay_map.get(cat, (0, 0.0))[0],
            "revenue": pay_map.get(cat, (0, 0.0))[1],
        }
        for cat in PAYMENT_CATEGORIES
    ]

    # Low-stock SKUs (stock <= 8)
    low_stock_rows = conn.execute(
        """
        SELECT id, sku, title, department, price, stock, image
        FROM products
        WHERE active = 1 AND stock <= 8
        ORDER BY stock ASC, price DESC
        LIMIT 12
        """
    ).fetchall()
    low_stock = [dict(r) for r in low_stock_rows]

    # Total catalog stats
    total_products = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
    active_products = conn.execute("SELECT COUNT(*) FROM products WHERE active = 1").fetchone()[0]

    # AI Care resolution metrics
    conv_rows = conn.execute("SELECT status FROM ai_conversations").fetchall()
    conv_total = len(conv_rows)
    needs_human = sum(1 for r in conv_rows if r["status"] == "needs-human")
    ai_resolved_pct = round(((conv_total - needs_human) / conv_total) * 100) if conv_total else 100

    # Abandoned carts value
    ab_row = conn.execute(
        "SELECT COUNT(*) AS cnt, COALESCE(SUM(cart_value), 0) AS total_val FROM abandoned_carts WHERE reminded = 0"
    ).fetchone()
    abandoned_open_count = int(ab_row["cnt"])
    abandoned_open_value = round(float(ab_row["total_val"]), 2)

    # RFM / Customer segments aggregated from orders
    cust_sql = conn.execute(
        """
        SELECT customer_email, customer_name, city,
               COUNT(*) AS order_count,
               COALESCE(SUM(CASE WHEN status NOT IN ('cancelled','returned') THEN total ELSE 0 END), 0) AS lifetime_value,
               MAX(created_at) AS last_order_at
        FROM orders
        GROUP BY customer_email
        ORDER BY lifetime_value DESC
        """
    ).fetchall()
    customers = []
    vip_count = 0
    for c in cust_sql:
        ltv = round(float(c["lifetime_value"]), 2)
        segment = "VIP Atelier" if ltv >= 1200 else ("Returning" if int(c["order_count"]) >= 2 or ltv >= 600 else "New Client")
        if segment == "VIP Atelier":
            vip_count += 1
        customers.append(
            {
                "email": c["customer_email"],
                "name": c["customer_name"],
                "city": c["city"],
                "orderCount": int(c["order_count"]),
                "lifetimeValue": ltv,
                "lastOrderAt": c["last_order_at"],
                "segment": segment,
            }
        )

    # Funnel metrics (base traffic + live tracked events)
    ev_rows = conn.execute(
        "SELECT event_type, COUNT(*) AS cnt FROM analytics_events GROUP BY event_type"
    ).fetchall()
    ev_map = {r["event_type"]: int(r["cnt"]) for r in ev_rows}
    funnel = {
        "views": 1240 + ev_map.get("view_item", 0),
        "addToBag": 284 + ev_map.get("add_to_cart", 0),
        "checkout": 86 + ev_map.get("checkout", 0),
        "purchased": active_count + ev_map.get("purchase", 0),
    }
    conversion_rate = round((funnel["purchased"] / funnel["views"]) * 100, 2) if funnel["views"] else 0.0
    pending_orders = sum(1 for r in order_rows if r["status"] == "pending")

    return {
        "kpis": {
            "totalRevenue": total_revenue,
            "totalOrders": total_orders,
            "activeOrders": active_count,
            "pendingOrders": pending_orders,
            "aov": aov,
            "mobilePct": mobile_pct,
            "conversionRate": conversion_rate,
            "totalProducts": total_products,
            "activeProducts": active_products,
            "lowStockCount": len(low_stock),
            "aiResolvedPct": ai_resolved_pct,
            "needsHumanCount": needs_human,
            "abandonedOpenCount": abandoned_open_count,
            "abandonedOpenValue": abandoned_open_value,
            "vipCustomerCount": vip_count,
        },
        "revenueByDepartment": revenue_by_dept,
        "paymentMix": payment_mix,
        "lowStockProducts": low_stock,
        "customers": customers,
        "funnel": funnel,
    }
