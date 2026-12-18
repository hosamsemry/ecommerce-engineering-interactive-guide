// Complete 22-Question Interview Prep Bank (Chapter 26)
// Structured by: Business Invariant, Failure Scenario, DB / Architecture Mechanism, Test & Monitor

window.INTERVIEW_BANK = [
  // Domain Questions (1–6)
  {
    id: 1,
    category: "domain",
    moduleIdx: 0,
    question: "What is the difference between a product and a SKU?",
    invariant: "A Product is the customer-facing commercial concept ('Classic T-Shirt'), whereas a SKU / ProductVariant ('TSHIRT-BLK-M') is the concrete sellable unit that owns inventory, barcode, weight, and often price.",
    failure: "Storing stock directly on Product makes it impossible to track Size M selling out while Size L still has 20 units, leading to oversold variants or broken warehouse picks.",
    mechanism: "Model Product 1 --- * ProductVariant with UNIQUE(sku) on ProductVariant; point InventoryBalance and OrderLine foreign keys to ProductVariant.",
    testMonitor: "Unit/integration tests enforcing unique SKUs and variant-level stock checks; monitor stockout rates and pick-error rates per SKU."
  },
  {
    id: 2,
    category: "domain",
    moduleIdx: 1,
    question: "Why should an order line store a price snapshot?",
    invariant: "Historical orders are immutable commercial contracts; they must always preserve the exact unit price, SKU, name, currency, discount allocation, and tax agreed at purchase time.",
    failure: "When a merchant updates catalog prices later, old orders joined to live ProductVariant.price silently change—corrupting customer receipts, refunds, and financial reports.",
    mechanism: "Store snapshot columns directly on OrderLine (sku, name_snapshot, unit_price, discount_amount, tax_amount, currency, line_total) using DecimalField or integer minor units; archive instead of hard-deleting products.",
    testMonitor: "Regression test that mutates catalog price after placing an order and asserts historical order totals and refund caps remain unchanged."
  },
  {
    id: 3,
    category: "domain",
    moduleIdx: 3,
    question: "What is the difference between an order, payment, and shipment status?",
    invariant: "Commercial agreement (Order), money movement (Payment), physical dispatch (Fulfilment/Shipment), and returns (Return) evolve along independent lifecycles.",
    failure: "Collapsing all four into a single status enum or `is_paid` boolean breaks real workflows—like a CAPTURED order still UNFULFILLED, or a DELIVERED order with a PARTIALLY_REFUNDED return.",
    mechanism: "Store four separate status dimensions plus an append-only StatusHistory audit log and domain transition guards that reject illegal jumps.",
    testMonitor: "State-machine unit tests for allowed & forbidden transitions; alert on stuck cross-states (e.g., CAPTURED + UNFULFILLED > 2 hours)."
  },
  {
    id: 4,
    category: "domain",
    moduleIdx: 5,
    question: "How would you support partial fulfilment?",
    invariant: "One order can dispatch across multiple shipments or warehouses, and cumulative shipped units per line must never exceed eligible ordered quantity.",
    failure: "A single `order.tracking_number` column prevents shipping in-stock items while backordered items wait, or allows accidentally double-shipping the same line.",
    mechanism: "Model Order 1 --- * Shipment 1 --- * ShipmentItem(order_line_id, qty). Track ordered_qty, fulfilled_qty, cancelled_qty on OrderLine transactionally (fulfilled_qty <= ordered_qty - cancelled_qty).",
    testMonitor: "Integration tests dispatching 2 shipments for a 3-unit line and rejecting over-fulfilment; track split-shipment ratio and time-to-full-fulfilment."
  },
  {
    id: 5,
    category: "domain",
    moduleIdx: 5,
    question: "How would you model a return and partial refund?",
    invariant: "Returned goods are inspected before restocking, and cumulative refunds against a payment must never exceed the captured amount.",
    failure: "Auto-restocking damaged returns sells broken goods to the next buyer; double-clicking 'Refund' in admin issues two partial refunds for the same item.",
    mechanism: "Model ReturnRequest + ReturnLine(order_line_id, qty, condition) and Payment 1 --- * Refund(amount, currency, idempotency_key, actor). Only add +qty StockMovement after condition=SELLABLE; lock Payment row transactionally to enforce refund caps.",
    testMonitor: "Tests for sellable vs damaged returns and duplicate refund retries; monitor refund rates, restock discrepancies, and staff refund audit logs."
  },
  {
    id: 6,
    category: "domain",
    moduleIdx: 1,
    question: "How do coupons enforce global and per-customer limits?",
    invariant: "A coupon with max_redemptions=100 or per_customer_limit=1 must never exceed its cap, even under simultaneous checkouts.",
    failure: "Two parallel requests from the same customer—or bots racing for the final slot—both read redemptions_used=99 and apply the discount.",
    mechanism: "Persist CouponRedemption(coupon_id, customer_id, order_id) with UNIQUE(coupon_id, customer_id) and update global count atomically (`UPDATE coupons SET used = used + 1 WHERE id=$1 AND used < max_uses`).",
    testMonitor: "PostgreSQL concurrency test racing two requests for the last coupon redemption; alert on coupon abuse/brute-force spikes."
  },

  // Backend & Database Questions (7–15)
  {
    id: 7,
    category: "backend",
    moduleIdx: 2,
    question: "How do you prevent overselling the last item?",
    invariant: "available = on_hand - reserved must never drop below zero for non-backorder SKUs.",
    failure: "TOCTOU race: two concurrent requests read available=1 before either writes, both reserve it, and stock drops to -1.",
    mechanism: "Use PostgreSQL transactional concurrency control: atomic conditional UPDATE (`WHERE (on_hand - reserved) >= qty`, check rowcount==1) or `SELECT ... FOR UPDATE`, backed by `CHECK (on_hand >= reserved)` and expiring InventoryReservation rows.",
    testMonitor: "Multi-threaded pytest concurrency test against real PostgreSQL (not SQLite) racing buyers on stock=1; alert immediately if available < 0 or lock waits spike."
  },
  {
    id: 8,
    category: "backend",
    moduleIdx: 7,
    question: "How would you make order creation idempotent?",
    invariant: "Retrying the same logical checkout request must produce at most one order, one stock reservation, and one payment attempt.",
    failure: "Double-clicks or mobile network retries create duplicate orders and double-charge the customer.",
    mechanism: "Require an `Idempotency-Key` header with a DB UNIQUE constraint on `(customer_id, endpoint, idempotency_key)` + payload fingerprint. Persist key + order atomically; replay cached response on retry (or 409 on payload mismatch).",
    testMonitor: "API & concurrency tests firing identical Idempotency-Keys sequentially and in parallel; track replay hit rate and conflict counts."
  },
  {
    id: 9,
    category: "backend",
    moduleIdx: 3,
    question: "What if the client times out after the order was committed?",
    invariant: "The committed server order remains the single source of truth; the client safely recovers it without creating a duplicate.",
    failure: "Backend commits Order #500, response drops over flaky network, and a naive retry creates Order #501.",
    mechanism: "Persisted `Idempotency-Key` returns the original 201 Order #500 + payment next_action on client retry, and the customer can always resume pending orders via `GET /api/orders/`.",
    testMonitor: "Failure-injection test simulating dropped response post-commit followed by retry; monitor HTTP timeout rates and pending-payment order counts."
  },
  {
    id: 10,
    category: "backend",
    moduleIdx: 4,
    question: "What if a payment webhook is delivered twice?",
    invariant: "At-least-once webhook delivery must cause exactly-once order transitions, stock commits, emails, and fulfilment jobs.",
    failure: "Five duplicate `payment_succeeded` webhooks queue 5 fulfilment jobs, deduct stock 5 times, or spam 5 emails.",
    mechanism: "Verify HMAC signature, then inside `transaction.atomic()` insert `PaymentEvent` guarded by `UNIQUE(provider_event_id)`. Return 200 OK no-op on duplicates; validate amount, currency, and current payment state.",
    testMonitor: "Concurrent webhook replay integration test; monitor duplicate webhook counts, invalid signature alerts, and processing latency."
  },
  {
    id: 11,
    category: "backend",
    moduleIdx: 4,
    question: "What if the payment provider times out after it has actually created the transaction?",
    invariant: "Ambiguous outbound payment calls must never cause blind duplicate charges or lost confirmed payments.",
    failure: "Read timeout makes backend mark attempt FAILED; customer retries and gets charged twice when the first provider transaction actually succeeded.",
    mechanism: "Create local `PaymentAttempt` BEFORE calling the provider with a stable provider Idempotency-Key. On timeout mark `UNKNOWN/PENDING_VERIFICATION` and resolve via webhooks, server-to-server lookup job, and daily reconciliation.",
    testMonitor: "Failure test mocking provider timeout after remote charge creation; alert on PaymentAttempts stuck in UNKNOWN/INITIATED."
  },
  {
    id: 12,
    category: "backend",
    moduleIdx: 2,
    question: "How would you handle a deadlock during stock reservation?",
    invariant: "Multi-item checkouts reserving overlapping SKUs must complete atomically without permanent failures or partial locks.",
    failure: "Order A locks SKU-1 then waits for SKU-2 while Order B locks SKU-2 then waits for SKU-1, triggering PostgreSQL deadlock (40P01).",
    mechanism: "Acquire row locks in strict deterministic order—sort items by `(warehouse_id, sku_id)` ascending before `SELECT ... FOR UPDATE`, keep transactions short (no external I/O), and add bounded retry with jitter for deadlock errors.",
    testMonitor: "PostgreSQL concurrency test checking out `[SKU-A, SKU-B]` vs `[SKU-B, SKU-A]` simultaneously; monitor DB deadlock counter and lock wait time."
  },
  {
    id: 13,
    category: "backend",
    moduleIdx: 6,
    question: "How would you index a customer's order history?",
    invariant: "Customer order history loads fast and deterministically at millions of rows while strictly enforcing customer ownership.",
    failure: "Filtering by customer without a composite index triggers filesorts/scans, and deep OFFSET pagination degrades and shifts rows during inserts.",
    mechanism: "Create composite B-tree index `orders(customer_id, created_at DESC, id DESC)`, use cursor/keyset pagination on `(created_at, id)`, and prevent N+1 queries on lines with `prefetch_related`.",
    testMonitor: "Verify `EXPLAIN (ANALYZE, BUFFERS)` uses Index Scan without sort spill; track endpoint p95/p99 latency and SQL query counts."
  },
  {
    id: 14,
    category: "backend",
    moduleIdx: 6,
    question: "How do you ensure a Celery task is safe to retry?",
    invariant: "Because Celery runs at-least-once, executing the same task twice must yield the exact same final business state.",
    failure: "Worker crashes after sending email or booking a shipment, broker redelivers the task, and the customer gets spammed or double-shipped.",
    mechanism: "Pass entity IDs (not stale objects), re-check DB state inside a transaction, enforce DB unique constraints or external idempotency keys, set timeouts + exponential backoff with jitter, and send exhausted tasks to a dead-letter queue.",
    testMonitor: "Integration test executing the task twice with identical args and asserting zero duplicate side effects; monitor queue age, retries, and DLQ size."
  },
  {
    id: 15,
    category: "backend",
    moduleIdx: 6,
    question: "What is the transactional outbox pattern and when would you use it?",
    invariant: "Every critical committed DB change must eventually publish its downstream event—and never publish if the DB transaction rolls back.",
    failure: "Dual-write crash: DB commits Order #77, process dies before publishing Celery task (lost forever); `on_commit()` still has a crash window between commit and broker ack.",
    mechanism: "Insert `OutboxEvent(PENDING)` inside the SAME `transaction.atomic()` block as the Order write. A relay worker polls pending rows (`FOR UPDATE SKIP LOCKED`), publishes to Celery/broker, and marks `DELIVERED`.",
    testMonitor: "Failure test crashing app post-commit and verifying relay delivery; alert on pending outbox row count and oldest undelivered event age."
  },

  // System Design Questions (16–22)
  {
    id: 16,
    category: "system",
    moduleIdx: 8,
    question: "Design a checkout system for a flash sale.",
    invariant: "Preserve stock correctness (`available >= 0`) and platform availability under 10–100× sudden traffic spikes.",
    failure: "Traffic + bots saturate DB connections and row locks on one hot SKU; blindly adding web workers piles onto the saturated DB and triggers full outage.",
    mechanism: "Precompute/cache read-heavy catalog pages; place rate limits, bot protection, per-customer caps, and checkout admission queueing ahead of writes; use atomic short-TTL stock reservations with no network calls inside DB TXNs; async outbox for post-order work.",
    testMonitor: "Load test end-to-end browse→cart→checkout under hot-SKU contention; monitor DB lock waits, pool saturation, queue backlog, and checkout p99."
  },
  {
    id: 17,
    category: "system",
    moduleIdx: 2,
    question: "Design inventory across multiple warehouses.",
    invariant: "Stock accuracy is tracked per `(sku_id, warehouse_id)` with clear sourcing, split-shipment, and pick-shortage recovery rules.",
    failure: "A single global `product.stock = 5` hides that 3 units are in Cairo and 2 in Alexandria—breaking shipping quotes and warehouse picks.",
    mechanism: "Model `InventoryBalance(sku_id, warehouse_id, on_hand, reserved)` with `UNIQUE(sku_id, warehouse_id)`, append-only `StockMovement` ledger, sourcing service by destination zone, and `Order 1 --- * Shipment` per warehouse.",
    testMonitor: "Multi-warehouse concurrency & split-shipment tests; monitor per-warehouse stockout rates, pick shortages, and inventory ageing."
  },
  {
    id: 18,
    category: "system",
    moduleIdx: 4,
    question: "Design a payment integration that supports multiple providers.",
    invariant: "Core order/payment logic stays decoupled from gateway quirks while preserving exact provider signature, currency, refund, and settlement semantics.",
    failure: "Hardcoding one gateway's payloads into order services causes fragile conditionals and broken webhooks/refunds when adding wallets or a second gateway.",
    mechanism: "Keep canonical models (`Payment`, `PaymentAttempt(provider, provider_ref)`, `PaymentEvent`, `Refund`) behind a `PaymentProviderAdapter` interface (`initiate`, `verify_webhook`, `fetch_status`, `capture`, `refund`) with isolated webhook endpoints and secrets.",
    testMonitor: "Contract tests using recorded sandbox webhook fixtures per provider; segment success rate, timeout rate, and reconciliation drift by provider."
  },
  {
    id: 19,
    category: "system",
    moduleIdx: 6,
    question: "Design a reliable order event pipeline.",
    invariant: "Every committed order milestone reliably notifies downstream consumers (fulfilment, notifications, search, accounting) without loss or corruption.",
    failure: "Synchronous fan-out slows checkout and fails partially; non-atomic broker publishes suffer dual-write loss; duplicate/out-of-order deliveries corrupt state.",
    mechanism: "Write versioned events (`event_id`, `event_type`, `aggregate_id`, `correlation_id`) via Transactional Outbox; relay via `SKIP LOCKED` poller or CDC (Debezium) to broker topics; idempotent consumers + DLQ + replay tooling.",
    testMonitor: "Failure tests for broker downtime, duplicates, and reordering; monitor outbox lag, consumer lag, DLQ depth, and trace latency."
  },
  {
    id: 20,
    category: "system",
    moduleIdx: 5,
    question: "How would you scale product search?",
    invariant: "Fast full-text search, facets, typo tolerance, and sorting while SQL remains the authoritative source of truth for prices and stock.",
    failure: "`ILIKE` queries and multi-attribute facet joins collapse PostgreSQL under load, or a stale search index shows out-of-stock/deleted items with no rebuild path.",
    mechanism: "Use OpenSearch/Elasticsearch as a derived read model; stream catalog/price/stock updates via outbox + batched Celery workers; use index aliases for zero-downtime reindexing and cursor/`search_after` pagination; revalidate at checkout.",
    testMonitor: "Integration tests for index sync + graceful degradation when search is down; monitor search p95 latency, zero-result rate, and indexing lag."
  },
  {
    id: 21,
    category: "system",
    moduleIdx: 4,
    question: "How would you reconcile payments and settlements?",
    invariant: "Internal captured payments, refunds, and fees must agree with provider transactions, net settlements, and bank deposits—surfacing every mismatch.",
    failure: "A missed webhook leaves a paid customer stuck in `PENDING_PAYMENT`, or silent chargebacks/fees make accounting drift from bank cash.",
    mechanism: "Scheduled jobs ingest provider transaction & settlement files into `ProviderTransaction`/`SettlementBatch`, matching against `PaymentAttempt`/`Refund` by reference, amount, and currency, flagging exceptions (`MISSING_INTERNAL`, `AMOUNT_MISMATCH`, `CHARGEBACK`) to an audited resolution queue.",
    testMonitor: "Fixture tests for missed webhooks, partial refunds, fees, and chargebacks; daily alert whenever unmatched reconciliation exceptions > 0."
  },
  {
    id: 22,
    category: "system",
    moduleIdx: 8,
    question: "How would you identify why paid orders are stuck before fulfilment?",
    invariant: "Every `CAPTURED` order must enter fulfilment within SLA, and ops must be able to diagnose and safely recover stuck orders.",
    failure: "Payment succeeded, yet warehouse never got the job due to missed webhook, outbox relay stall, Celery worker crash, or allocation failure.",
    mechanism: "Query stuck-order dashboard (`payment_status=CAPTURED AND fulfilment_status=UNFULFILLED AND age > SLA`), trace `order_id` via correlation IDs across logs, `PaymentEvent`, `OutboxEvent`, `StatusHistory`, and Celery DLQ, then trigger an idempotent audited replay action.",
    testMonitor: "Alert on paid-unfulfilled count & max age, webhook failures, outbox backlog, and queue age; maintain documented recovery runbooks."
  }
];
