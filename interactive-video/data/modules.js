// Ecommerce Engineering Interactive Video — Course Modules Data
// Covers all 30 chapters of ecommerce_engineering_complete_guide.md across 10 narrated modules.

window.COURSE_META = {
  title: "Ecommerce Engineering",
  subtitle: "A Complete Interactive Video Guide for Backend & Software Engineers",
  sourceFile: "ecommerce_engineering_complete_guide.md",
  totalChapters: 30,
  voice: "en-US-ChristopherNeural"
};

window.COURSE_MODULES = [
  // =========================================================================
  // MODULE 1 — CHAPTERS 1–2
  // =========================================================================
  {
    id: "module-01",
    index: 1,
    chapters: "Ch 1–2",
    title: "Domains & Business Vocabulary",
    shortTitle: "Domains & Vocab",
    accent: "#38bdf8",
    audioFile: "interactive-video/audio/module-01.mp3",
    labTitle: "Interactive 13-Domain Architecture & Vocabulary Explorer",
    labHint: "Click any domain tile to inspect what it owns, its hardest boundary bug, and core terminology.",
    cues: [
      {
        id: "m1-c1",
        tag: "Chapter 1 · System Reality",
        headline: "More Than a Catalog + Checkout Page",
        spoken: "Welcome to Ecommerce Engineering. An ecommerce platform is not just a product catalog with a checkout page. It coordinates eight business processes that must always agree, from product discovery and accurate pricing, to inventory reservation, payment confirmation, fulfilment, returns, and financial recording.",
        visualType: "pipeline",
        items: [
          { step: "01", label: "Discover", sub: "Price & Stock" },
          { step: "02", label: "Select", sub: "Variants & Qty" },
          { step: "03", label: "Quote", sub: "Amount Due" },
          { step: "04", label: "Reserve", sub: "Protect Stock" },
          { step: "05", label: "Pay", sub: "Confirm Outcome" },
          { step: "06", label: "Confirm", sub: "Create Order" },
          { step: "07", label: "Fulfil", sub: "Ship / Return" },
          { step: "08", label: "Record", sub: "Finance Ledger" }
        ]
      },
      {
        id: "m1-c2",
        tag: "Chapter 1 · Where Bugs Live",
        headline: "Hard Problems Happen at Boundaries",
        spoken: "The hardest engineering problems live at the boundaries between these steps: concurrent buyers racing for the last item, duplicate requests, late payment callbacks, external timeouts, partial failures, and changes to an order after placement.",
        visualType: "hazards",
        items: [
          { icon: "⚡", title: "Concurrent Purchases", desc: "Two buyers checking out the final unit at the same millisecond." },
          { icon: "🔁", title: "Duplicate Requests", desc: "Double-clicks, client retries, and repeated provider webhooks." },
          { icon: "⏱️", title: "Late Callbacks & Timeouts", desc: "Payment succeeds externally after your HTTP request timed out." },
          { icon: "🧩", title: "Partial Failures", desc: "DB committed, worker crashed, or split shipment partially returned." }
        ]
      },
      {
        id: "m1-c3",
        tag: "Chapter 1 · Domain Map",
        headline: "13 Distinct Ecommerce Domains",
        spoken: "Even inside a single Django monolith, ecommerce spans thirteen clear domains: Catalog, Pricing, Inventory, Cart, Checkout, Orders, Payments, Promotions, Shipping, Returns, Customer, Admin Operations, and Finance. Treating them as separate domains keeps boundaries clean.",
        visualType: "diagram",
        diagramKey: "domain-arch",
        items: [
          "Catalog", "Pricing", "Inventory", "Cart", "Checkout", "Orders",
          "Payments", "Promotions", "Shipping / Fulfilment", "Returns",
          "Customer", "Admin / Ops", "Finance"
        ]
      },
      {
        id: "m1-c4",
        tag: "Chapter 2 · Core Vocabulary",
        headline: "Speak the Business Language Precisely",
        spoken: "Learn the business vocabulary first so schemas match reality. Never confuse a Product with a SKU: a product can have many variants, while inventory belongs to the specific sellable SKU. Likewise, a refund returns money, which is different from cancelling an order, and Gross Merchandise Value is not the same as settled cash.",
        visualType: "compare",
        pairs: [
          { left: "Product", right: "SKU / Variant", note: "Commercial listing vs specific sellable stock unit" },
          { left: "Cart", right: "Order", note: "Mutable intention vs durable purchase agreement" },
          { left: "Cancel", right: "Refund", note: "Stopping fulfilment vs returning collected funds" },
          { left: "GMV", right: "Settlement", note: "Merchandise value sold vs net cash deposited by provider" }
        ]
      }
    ],
    quiz: [
      {
        question: "Why should inventory normally be attached to a SKU / Variant rather than directly to a Product?",
        options: [
          "Because each sellable combination (e.g., Size M / Black) has its own independent stock and barcode.",
          "Because SQL databases cannot store integer stock fields on a Product table.",
          "Because SKUs never change price while Products always change price."
        ],
        correct: 0,
        explanation: "A single Product like 'Classic T-Shirt' has multiple Variants/SKUs. Stock, barcodes, and often prices belong to the concrete sellable SKU."
      },
      {
        question: "Which statement accurately reflects ecommerce commercial vocabulary?",
        options: [
          "GMV always equals cash settled into the merchant's bank account.",
          "Cancelling an order and issuing a refund are distinct operations.",
          "An RMA is a payment gateway settlement batch."
        ],
        correct: 1,
        explanation: "Cancelling stops the order lifecycle; refunding returns collected money. RMA stands for Return Merchandise Authorization."
      }
    ],
    notes: [
      "Even in a monolith, keep Catalog, Pricing, Inventory, Orders, Payments, Fulfilment, Returns, and Finance conceptually separate.",
      "Key terms: Bundle/Kit (deducts component SKUs), Backorder vs Preorder, Split Shipment, Partial Fulfilment, Chargeback, Reconciliation."
    ]
  },

  // =========================================================================
  // MODULE 2 — CHAPTERS 3–4
  // =========================================================================
  {
    id: "module-02",
    index: 2,
    chapters: "Ch 3–4",
    title: "Product Catalogue & Pricing Engine",
    shortTitle: "Catalog & Pricing",
    accent: "#a78bfa",
    audioFile: "interactive-video/audio/module-02.mp3",
    labTitle: "SKU Matrix, Float-Bug Lab & Price Snapshot Simulator",
    labHint: "Test IEEE-754 float drift vs integer minor units, apply discounts, then change the catalog price to watch the order snapshot stay safe.",
    cues: [
      {
        id: "m2-c1",
        tag: "Chapter 3 · Catalogue Design",
        headline: "Product, Variant, Attributes & Lifecycle",
        spoken: "A solid product catalog separates the Product from its Product Variants and SKUs. Use ordinary typed columns for frequent filters instead of over-generalizing into an Entity-Attribute-Value schema. And never hard-delete products: move them to archived or discontinued so historical orders still display what customers bought.",
        visualType: "table",
        headers: ["Entity", "Key Fields", "Rule"],
        rows: [
          ["Product", "title, brand, categories, status", "Lifecycle: draft → active → archived / discontinued"],
          ["ProductVariant", "sku, options, barcode, weight", "Determines SKU, price, and inventory check"],
          ["Attributes", "Typed columns + selective JSON/flex", "Avoid over-generalized EAV for core filters"]
        ]
      },
      {
        id: "m2-c2",
        tag: "Chapter 4 · Pricing Engine",
        headline: "Pricing Is a Rule Engine, Not qty * price",
        spoken: "Pricing is a business rule engine, not simple multiplication. Starting from a subtotal, you apply item discounts, order discounts, shipping, taxes, and fees—and the exact order of operations depends on local tax law and whether displayed prices are tax-inclusive or tax-exclusive.",
        visualType: "formula",
        lines: [
          { op: " ", label: "Subtotal", detail: "List / Sale / Price-List / Tiered unit price × qty" },
          { op: "−", label: "Item Discounts", detail: "SKU or category promotions" },
          { op: "−", label: "Order Discounts", detail: "Coupons, stacking priority & limits" },
          { op: "+", label: "Shipping & Taxes", detail: "Order of ops depends on local rules" },
          { op: "=", label: "Amount Due", detail: "Always calculated on the server", highlight: true }
        ]
      },
      {
        id: "m2-c3",
        tag: "Chapter 4 · Money Representation",
        headline: "Never Use Binary Floats for Money",
        spoken: "Never represent money with binary floating-point numbers. Always use fixed-precision Decimals or integer minor units like cents or piasters, paired with an explicit currency code. One hundred without a currency is meaningless.",
        visualType: "code",
        title: "Safe Money Representation",
        code: `# BAD: binary float drift
>>> 0.1 + 0.2
0.30000000000000004  # ❌ Accounting mismatch!

# GOOD: DecimalField or integer minor units + explicit currency
unit_price = models.DecimalField(max_digits=12, decimal_places=2)
currency   = models.CharField(max_length=3)  # e.g. "USD", "EGP"
# Or: amount_minor = 1999  # cents / piasters`
      },
      {
        id: "m2-c4",
        tag: "Chapter 4 · Commercial Integrity",
        headline: "Validate Coupons Server-Side & Snapshot Prices",
        spoken: "Always validate coupon rules—dates, segments, minimum spend, usage limits, and stacking—strictly on the server. Finally, when an order is created, snapshot the SKU, name, unit price, discount allocation, tax, and currency on the order line. Never recalculate an old order from today's catalog price.",
        visualType: "snapshot",
        leftTitle: "Live Catalog (Mutable)",
        leftItems: ["SKU: TSHIRT-BLK-M", "Current Price: $35.00 (updated today)"],
        rightTitle: "OrderLine #4091 (Immutable Snapshot)",
        rightItems: ["SKU: TSHIRT-BLK-M", "Agreed Unit Price: $25.00", "Discount: -$5.00 | Tax: $2.80", "Currency: USD | Line Total: $22.80"]
      }
    ],
    quiz: [
      {
        question: "A merchant discontinues a popular jacket and raises prices on all shirts. What should happen to historical orders?",
        options: [
          "Hard-delete the jacket and recalculate old orders using the new shirt prices.",
          "Archive/discontinue the jacket and keep immutable price and name snapshots on historical order lines.",
          "Store only product IDs on orders and cache totals in Redis."
        ],
        correct: 1,
        explanation: "Never delete products referenced by historical orders, and always snapshot commercial values (SKU, unit price, tax, discount, currency) at purchase time."
      },
      {
        question: "Which money representation is safe for ecommerce backend calculations?",
        options: [
          "Python float rounded at display time",
          "Fixed-precision Decimal or integer minor units paired with an explicit currency",
          "Plain integer without storing currency"
        ],
        correct: 1,
        explanation: "Binary floats introduce rounding drift. Always use DecimalField or integer minor units together with an explicit currency code."
      }
    ],
    notes: [
      "Clarify early: multi-category products, mandatory vs optional variants, scheduled availability, bundles, and tax-inclusive vs tax-exclusive pricing.",
      "Promotions must define stacking rules, priority, per-customer usage limits, and global redemption limits enforced server-side."
    ]
  },

  // =========================================================================
  // MODULE 3 — CHAPTER 5
  // =========================================================================
  {
    id: "module-03",
    index: 3,
    chapters: "Ch 5",
    title: "Inventory & Stock Correctness",
    shortTitle: "Inventory & Locks",
    accent: "#34d399",
    audioFile: "interactive-video/audio/module-03.mp3",
    labTitle: "Live Overselling Race-Condition & Reservation Simulator",
    labHint: "Stock is 1. Trigger two simultaneous buyers in Unsafe Mode vs Safe Locking Mode, watch the movement ledger, and test reservation expiry!",
    cues: [
      {
        id: "m3-c1",
        tag: "Chapter 5 · Stock Model",
        headline: "Available = On Hand − Reserved",
        spoken: "Inventory is a concurrency problem, not a single integer column. At minimum, separate On Hand physical stock, Reserved stock held for active checkouts, and Available stock, which equals on hand minus reserved. Track every change in an auditable stock movement ledger recording SKU, location, delta, reason, and reference.",
        visualType: "formula",
        lines: [
          { op: " ", label: "On Hand", detail: "Physical units recorded at warehouse location" },
          { op: "−", label: "Reserved", detail: "Temporarily allocated to active checkouts / orders" },
          { op: "=", label: "Available", detail: "Sellable right now (excludes damaged / quarantined)", highlight: true }
        ]
      },
      {
        id: "m3-c2",
        tag: "Chapter 5 · Concurrency",
        headline: "Preventing Overselling Under Race Conditions",
        spoken: "Imagine stock is one and two customers check out simultaneously. If both read available equals one before updating, you oversell. Prevent this in the database with atomic conditional updates, row-level locking via SELECT FOR UPDATE, or transactional reservation tables. Never rely casually on a Redis lock to replace SQL correctness.",
        visualType: "diagram",
        diagramKey: "inventory-lock",
        title: "Atomic Conditional Update vs Row Lock (PostgreSQL)",
        code: `-- 1. Atomic conditional update (check affected row count == 1)
UPDATE inventory_balance
SET reserved = reserved + 1
WHERE sku_id = $1 AND warehouse_id = $2
  AND (on_hand - reserved) >= 1;

-- 2. Or row-level lock inside a transaction
BEGIN;
SELECT on_hand, reserved FROM inventory_balance
WHERE sku_id = $1 AND warehouse_id = $2 FOR UPDATE;
-- verify (on_hand - reserved) >= qty, then UPDATE & COMMIT;`
      },
      {
        id: "m3-c3",
        tag: "Chapter 5 · Reservations & Warehouses",
        headline: "Expiring Reservations & Multi-Warehouse Reality",
        spoken: "Reserve stock for a limited checkout window. When payment is confirmed, commit the deduction. If payment fails or times out, a background worker releases expired reservations back to available stock. And model stock per SKU and warehouse from day one—avoid a single global product stock column.",
        visualType: "pipeline",
        items: [
          { step: "01", label: "Checkout Starts", sub: "Create Reservation (TTL)" },
          { step: "02", label: "Payment Attempt", sub: "Stock Protected" },
          { step: "03a", label: "Paid", sub: "Commit & Deduct Ledger" },
          { step: "03b", label: "Failed / Expired", sub: "Job Releases Stock" }
        ]
      }
    ],
    quiz: [
      {
        question: "Why is a naive 'read available stock in Python, then save updated stock' unsafe during a flash sale?",
        options: [
          "Two concurrent requests can both read available = 1 before either writes, overselling the item.",
          "Python integers cannot be subtracted inside Django views.",
          "PostgreSQL automatically rejects concurrent reads."
        ],
        correct: 0,
        explanation: "Classic TOCTOU race condition! Use an atomic conditional UPDATE (`WHERE on_hand - reserved >= qty`) or transactional `SELECT ... FOR UPDATE`."
      },
      {
        question: "Why maintain a Stock Movement ledger in addition to the current balance?",
        options: [
          "A balance alone cannot explain how stock reached its current value (receipts, sales, returns, damage, manual adjustments).",
          "It replaces the need for database transactions.",
          "It allows caching stock permanently without expiry."
        ],
        correct: 0,
        explanation: "An auditable movement ledger records SKU, location, delta, reason, reference, timestamp, and actor—essential for inventory audits and debugging."
      }
    ],
    notes: [
      "Redis distributed locks need expiry, ownership, and fencing tokens; do not use them to bypass SQL transactional invariants.",
      "Multi-warehouse decisions: warehouse selection, split fulfilment, stock transfers, and stockout recovery after order acceptance."
    ]
  },

  // =========================================================================
  // MODULE 4 — CHAPTERS 6–7
  // =========================================================================
  {
    id: "module-04",
    index: 4,
    chapters: "Ch 6–7",
    title: "Cart, Checkout & Order State Machines",
    shortTitle: "Checkout & Orders",
    accent: "#fbbf24",
    audioFile: "interactive-video/audio/module-04.mp3",
    labTitle: "Interactive 4-Dimension Order State Machine Simulator",
    labHint: "Trigger lifecycle transitions, test an illegal state jump, and watch Order, Payment, Fulfilment, and Return statuses evolve independently!",
    cues: [
      {
        id: "m4-c1",
        tag: "Chapter 6 · Cart vs Checkout",
        headline: "Cart Is Mutable; Checkout Revalidates Everything",
        spoken: "A cart is a mutable intention—anonymous or logged in, often merged after login—never an authoritative order. At checkout, the server must revalidate everything: active SKUs, current prices, promotion eligibility, stock reservations, destination shipping rules, taxes, and the final total. Never trust a client-supplied total.",
        visualType: "compare",
        pairs: [
          { left: "Cart", right: "Checkout Quote → Order", note: "Mutable selection vs server-revalidated durable commitment" },
          { left: "Client Total", right: "Server Calculation", note: "Browser displays quote; backend owns final amount" },
          { left: "Slow External Call", right: "DB Transaction", note: "Commit order/reservation BEFORE waiting on provider network I/O" }
        ]
      },
      {
        id: "m4-c2",
        tag: "Chapter 6 · Safe Checkout Sequence",
        headline: "Keep DB Transactions Short — Never Hold Over Network I/O",
        spoken: "A reliable checkout validates permissions, recalculates totals, reserves stock, creates the order with price snapshots, creates a local payment attempt, and commits the database transaction—before calling the external payment provider. Holding a database transaction open across a slow network call starves your database.",
        visualType: "diagram",
        diagramKey: "checkout-txn",
        items: [
          { step: "01", label: "Validate", sub: "Cart, Auth, Coupon" },
          { step: "02", label: "Recalculate", sub: "Price, Ship, Tax" },
          { step: "03", label: "TXN Commit", sub: "Reserve + Order + Attempt" },
          { step: "04", label: "Call Provider", sub: "Outside DB TXN" },
          { step: "05", label: "Async Result", sub: "Signed Webhook" }
        ]
      },
      {
        id: "m4-c3",
        tag: "Chapter 7 · State Machines",
        headline: "Separate the 4 Independent State Dimensions",
        spoken: "Never reduce an order to a single boolean like is-paid, or cram unrelated concepts into one status column. Separate four dimensions: Order status, Payment status, Fulfilment status, and Return status. A paid order can still be unfulfilled, and a delivered order can later enter a return.",
        visualType: "dimensions",
        dimensions: [
          { name: "Order Status", color: "#38bdf8", states: ["PENDING_PAYMENT", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] },
          { name: "Payment Status", color: "#34d399", states: ["PENDING", "AUTHORIZED", "CAPTURED", "FAILED", "PARTIALLY_REFUNDED", "REFUNDED"] },
          { name: "Fulfilment Status", color: "#fbbf24", states: ["UNFULFILLED", "PARTIALLY_FULFILLED", "FULFILLED"] },
          { name: "Return Status", color: "#f472b6", states: ["NONE", "REQUESTED", "APPROVED", "RECEIVED", "INSPECTED", "COMPLETED"] }
        ]
      },
      {
        id: "m4-c4",
        tag: "Chapter 7 · Transitions & Line Quantities",
        headline: "Enforce Valid Transitions & Track Line Quantities",
        spoken: "Enforce allowed state transitions in your domain service layer and log every change with previous state, new state, actor, timestamp, and reason. On each order line, track ordered, fulfilled, cancelled, returned, and refunded quantities separately so partial shipments and partial refunds stay mathematically sound.",
        visualType: "table",
        headers: ["OrderLine Field", "Purpose", "Invariant"],
        rows: [
          ["ordered_qty", "Units customer agreed to buy", "Must be > 0"],
          ["fulfilled_qty", "Units dispatched across shipments", "≤ ordered_qty − cancelled_qty"],
          ["returned_qty", "Units returned via RMA", "≤ fulfilled_qty"],
          ["refunded_qty", "Units financially refunded", "≤ ordered_qty (audited)"]
        ]
      }
    ],
    quiz: [
      {
        question: "Why shouldn't you keep a database transaction open while calling an external payment provider API?",
        options: [
          "External network calls can be slow or hang, holding row locks and exhausting database connection pools.",
          "SQL databases cannot make outbound HTTP calls.",
          "Payment providers reject requests coming from inside transactions."
        ],
        correct: 0,
        explanation: "Commit your reservation, order, and local payment attempt first; call the provider outside the DB transaction and reconcile asynchronously."
      },
      {
        question: "Why should Order, Payment, Fulfilment, and Return statuses be modelled as separate dimensions?",
        options: [
          "Because a single order can be PAID yet UNFULFILLED, or DELIVERED with a PARTIAL RETURN in progress.",
          "Because databases limit ENUM columns to 3 values.",
          "Because payment providers require four separate SQL databases."
        ],
        correct: 0,
        explanation: "Combining unrelated lifecycles into one status field causes impossible states whenever partial fulfilment, cancellations, or returns occur."
      }
    ],
    notes: [
      "Always record a status history table: previous_state, new_state, actor, timestamp, reason, related_event.",
      "Clarify guest cart merging rules, inactive SKU handling in carts, and quote-to-order price drift."
    ]
  },

  // =========================================================================
  // MODULE 5 — CHAPTER 8
  // =========================================================================
  {
    id: "module-05",
    index: 5,
    chapters: "Ch 8",
    title: "Payments, Webhooks & Idempotency",
    shortTitle: "Payments & Webhooks",
    accent: "#f43f5e",
    audioFile: "interactive-video/audio/module-05.mp3",
    labTitle: "Payment Webhook Chaos & Idempotency Lab",
    labHint: "Fire 5x duplicate webhooks, simulate a closed browser tab, tamper a signature, and toggle the Unique Event ID guard to see the difference!",
    cues: [
      {
        id: "m5-c1",
        tag: "Chapter 8 · Payment Concepts",
        headline: "The Most Failure-Prone Integration",
        spoken: "Payments are the most failure-prone integration in ecommerce. Know the core lifecycle: Payment Intent, Authorization, Capture, Void, Refund, and Settlement. Model four distinct records—Payment, Payment Attempt, Payment Event, and Refund—because one order can have multiple attempts and multiple partial refunds.",
        visualType: "table",
        headers: ["Model", "Role", "Key Detail"],
        rows: [
          ["Payment", "Logical payment for an order", "Tracks overall payment status"],
          ["PaymentAttempt", "Each try with a provider", "Unique internal ID + idempotency key + provider ref"],
          ["PaymentEvent", "Incoming webhook log", "UNIQUE(provider_event_id) prevents double processing"],
          ["Refund", "Full or partial money return", "Amount, currency, reason, actor, provider ref"]
        ]
      },
      {
        id: "m5-c2",
        tag: "Chapter 8 · Golden Rule",
        headline: "Never Trust the Browser Redirect Alone",
        spoken: "Never trust the browser redirect to slash payment slash success as proof of payment. A customer can spoof it, or close their browser before returning. Treat the redirect purely as a user-experience hint. Confirm payment only via a cryptographically verified webhook or a server-to-server provider lookup.",
        visualType: "hazards",
        items: [
          { icon: "🌐", title: "Browser Redirect", desc: "UX hint only — user might close tab or tamper URL." },
          { icon: "🔐", title: "Signed Webhook", desc: "Verify HMAC signature + amount + currency + order match." },
          { icon: "🔁", title: "Server Lookup", desc: "Fallback verification when webhooks are delayed or missed." },
          { icon: "🛡️", title: "Zero Raw Card Data", desc: "Use hosted checkout / tokenization; keep secrets out of logs." }
        ]
      },
      {
        id: "m5-c3",
        tag: "Chapter 8 · Webhook Reality & Idempotency",
        headline: "Duplicates, Delays & Out-of-Order Delivery",
        spoken: "Assume every webhook can arrive five times, late, or out of order. Verify signatures, validate amount and currency—not just status—and enforce a database uniqueness constraint on the provider event ID. If payment succeeded arrives five times, your system must transition the order and trigger fulfilment exactly once.",
        visualType: "diagram",
        diagramKey: "payment-webhook",
        title: "Idempotent Webhook Processing",
        code: `with transaction.atomic():
    # DB UNIQUE constraint on provider_event_id guards against races
    event, created = PaymentEvent.objects.get_or_create(
        provider_event_id=payload["id"],
        defaults={"payload_meta": safe_meta}
    )
    if not created:
        return HttpResponse(status=200)  # Safe duplicate no-op

    verify_amount_and_currency(attempt, payload)
    transition_payment_and_order_once(attempt, "CAPTURED")`
      },
      {
        id: "m5-c4",
        tag: "Chapter 8 · Reconciliation & Local Providers",
        headline: "Reconcile Everything & Know Your Provider",
        spoken: "Webhooks alone are not an accounting strategy. Build periodic reconciliation comparing internal attempts, provider transactions, settlements, refunds, chargebacks, and bank deposits. And study your exact provider mode—such as Paymob hosted checkout, wallets, or cards—never assuming two providers behave identically.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Internal Attempts", sub: "Your SQL Ledger" },
          { step: "2", label: "Provider Txns", sub: "Gateway API" },
          { step: "3", label: "Settlements", sub: "Net of Fees" },
          { step: "4", label: "Bank Deposits", sub: "Reconciled Truth" }
        ]
      }
    ],
    quiz: [
      {
        question: "A payment provider delivers the same `payment_succeeded` webhook 4 times concurrently. What best prevents double fulfilment?",
        options: [
          "A database UNIQUE constraint on `provider_event_id` combined with transactional idempotent state transitions.",
          "Returning HTTP 500 on the first webhook.",
          "Checking a Python `set()` stored in process memory."
        ],
        correct: 0,
        explanation: "In-memory sets fail across workers/restarts and race conditions. A database UNIQUE constraint enforces idempotency even under concurrent delivery."
      },
      {
        question: "When validating a payment success webhook, what must you verify beyond the status field?",
        options: [
          "Only the customer's browser user-agent.",
          "Cryptographic signature, provider reference, exact amount, currency, and expected order/payment relationship.",
          "Nothing — if the URL is secret, the webhook is trustworthy."
        ],
        correct: 1,
        explanation: "Always verify signature authenticity, amount, currency, and reference match—never rely on obscurity or status alone."
      }
    ],
    notes: [
      "PCI DSS & Security: Never store raw card numbers or CVV, use HTTPS, restrict & audit refund permissions.",
      "For regional providers like Paymob, verify the exact integration mode (hosted checkout, payment key, wallet, card, COD) rather than assuming uniform behavior."
    ]
  },

  // =========================================================================
  // MODULE 6 — CHAPTERS 9–12
  // =========================================================================
  {
    id: "module-06",
    index: 6,
    chapters: "Ch 9–12",
    title: "Shipping, Returns, Accounts & Discovery",
    shortTitle: "Shipping & Returns",
    accent: "#2dd4bf",
    audioFile: "interactive-video/audio/module-06.mp3",
    labTitle: "Split-Shipment, Return Inspection & Address Snapshot Lab",
    labHint: "Dispatch split packages, inspect returned goods (Sellable vs Damaged), and edit a saved address to see historical orders stay intact.",
    cues: [
      {
        id: "m6-c1",
        tag: "Chapter 9 · Shipping & Fulfilment",
        headline: "Shipment Is Not the Same as Order",
        spoken: "Shipping has its own rules: zones, weights, COD fees, remote surcharges, and free-shipping thresholds—all calculated on the server, never trusted from the frontend. Model Shipments separately from Orders so one order can split into multiple packages, each with its own carrier, tracking number, and defensive carrier webhook handling.",
        visualType: "compare",
        pairs: [
          { left: "1 Order", right: "N Shipments", note: "Split packages across warehouses or carriers" },
          { left: "Carrier Webhook", right: "Internal State", note: "Authenticate, deduplicate, and map external statuses" },
          { left: "Shipping Fee", right: "Backend Rules / API", note: "Depends on destination, weight, speed, COD fee" }
        ]
      },
      {
        id: "m6-c2",
        tag: "Chapter 10 · Returns & Refunds",
        headline: "Inspect Before Restocking — Never Auto-Restock",
        spoken: "Returns are a controlled workflow, not a single status flip: request, eligibility check, approval, pickup, warehouse receipt, and inspection. Classify returned items as sellable, damaged, or missing before issuing refunds or adjusting stock. Never automatically add returned items back to available stock before warehouse inspection confirms they are sellable.",
        visualType: "diagram",
        diagramKey: "rma-flow",
        items: [
          { step: "01", label: "RMA Request", sub: "Check Window" },
          { step: "02", label: "Approve", sub: "Arrange Pickup" },
          { step: "03", label: "Inspect", sub: "Sellable vs Damaged" },
          { step: "04", label: "Refund", sub: "Full / Partial / COD" },
          { step: "05", label: "Restock?", sub: "Only If Sellable!" }
        ]
      },
      {
        id: "m6-c3",
        tag: "Chapter 11 · Customers & Addresses",
        headline: "Snapshot Order Addresses & Enforce Ownership",
        spoken: "Support both accounts and guest checkout cleanly. When a customer edits a saved address later, historical orders must not silently change—snapshot the shipping and billing address on the order. And enforce object-level authorization in every backend query so no customer can read another customer's cart, address, or order.",
        visualType: "snapshot",
        leftTitle: "Customer Saved Address (Edited)",
        leftItems: ["Street: 99 New Nile Ave, Cairo", "Updated: Today"],
        rightTitle: "Historical Order #1042 (Address Snapshot)",
        rightItems: ["Shipped To: 12 Old Tahrir St, Cairo", "Preserved immutably for audit & carrier proof"]
      },
      {
        id: "m6-c4",
        tag: "Chapter 12 · Search & Discovery",
        headline: "Search Indexes Are Derived Read Models",
        spoken: "For product discovery, a relational database works well early on; at larger scale, Elasticsearch or OpenSearch adds facets, synonyms, and typo tolerance. Remember: a search index is a derived read model, never the source of truth—plan for reliable reindexing. And prefer cursor or keyset pagination over expensive deep offsets.",
        visualType: "compare",
        pairs: [
          { left: "SQL Database", right: "Source of Truth", note: "Authoritative catalog, price, and stock" },
          { left: "Search Engine", right: "Derived Read Model", note: "Eventually consistent; rebuildable via reindex" },
          { left: "Offset Pagination", right: "Cursor / Keyset", note: "Cursor avoids deep scan cost & shifting duplicates" }
        ]
      }
    ],
    quiz: [
      {
        question: "When should a returned item be added back into `available` inventory?",
        options: [
          "Immediately when the customer clicks 'Request Return'.",
          "Only after the warehouse receives and inspects the item and confirms it is sellable.",
          "As soon as the refund is issued."
        ],
        correct: 1,
        explanation: "Returned goods may be damaged, opened, or missing parts. Always inspect first and only restock sellable items."
      },
      {
        question: "A customer moves to a new apartment and updates their saved address. What should happen to an order delivered last month?",
        options: [
          "Its shipping address should remain unchanged because the order stored an address snapshot.",
          "Its shipping address should update via foreign key to the new apartment.",
          "The old order should be deleted."
        ],
        correct: 0,
        explanation: "Snapshot address fields on the order (or version addresses) so historical delivery records never mutate retroactively."
      }
    ],
    notes: [
      "Return edge cases: partial line returns, shipping fee refundability, coupon recalculation on partial return, and COD refund methods.",
      "Never rely on frontend filtering for customer data ownership—enforce authorization in every backend queryset/handler."
    ]
  },

  // =========================================================================
  // MODULE 7 — CHAPTERS 13–14
  // =========================================================================
  {
    id: "module-07",
    index: 7,
    chapters: "Ch 13–14",
    title: "Architecture, Outbox & Database Design",
    shortTitle: "Architecture & DB",
    accent: "#818cf8",
    audioFile: "interactive-video/audio/module-07.mp3",
    labTitle: "Dual-Write Crash vs Transactional Outbox Simulator",
    labHint: "Click 'Commit & Crash Process' in Dual-Write Mode to see the lost Celery event — then switch to Transactional Outbox and watch it recover!",
    cues: [
      {
        id: "m7-c1",
        tag: "Chapter 13 · Modular Monolith",
        headline: "Start With a Clean Modular Monolith",
        spoken: "Start with a modular monolith unless you have a measurable reason for microservices—like independent scaling, security isolation, or separate team ownership. Structure clean layers: API, Application Services, Domain rules, and Infrastructure. Keep business logic out of views, serializers, signals, and model save methods.",
        visualType: "layers",
        layers: [
          { name: "API Layer", desc: "HTTP parsing, auth, validation, response mapping", color: "#38bdf8" },
          { name: "Application / Service Layer", desc: "Use cases: place_order(), reserve_stock(), capture_payment()", color: "#818cf8" },
          { name: "Domain Layer", desc: "Business rules, entities, value objects, state transitions", color: "#34d399" },
          { name: "Infrastructure Layer", desc: "ORM, payment clients, carriers, Redis, Celery queue", color: "#fbbf24" }
        ]
      },
      {
        id: "m7-c2",
        tag: "Chapter 13 · Async & Dual-Write",
        headline: "Solve the Dual-Write Bug With Transactional Outbox",
        spoken: "Offload emails, invoices, search indexing, expiry sweeps, and reconciliation to background workers like Celery—and make every task idempotent because delivery is at-least-once. Watch out for the dual-write bug: if your process crashes between committing an order and publishing a task, the event vanishes. Fix it with a Transactional Outbox written in the same database transaction.",
        visualType: "diagram",
        diagramKey: "outbox-seq",
        title: "Transactional Outbox Pattern",
        code: `with transaction.atomic():
    order = Order.objects.create(...)
    # Written in the SAME atomic DB transaction!
    OutboxEvent.objects.create(
        event_type="ORDER_CONFIRMED",
        aggregate_id=order.id,
        payload={"order_id": str(order.id)},
    )
# Relay worker polls undelivered OutboxEvents → publishes → marks delivered
# Consumers still enforce idempotency (at-least-once delivery)!`
      },
      {
        id: "m7-c3",
        tag: "Chapter 13 · Caching Rules",
        headline: "Cache Read Models — Never Financial or Stock Truth",
        spoken: "Cache safely: category trees, product read models, menus, and shipping zones are great candidates. Be very careful caching stock availability, customer-specific prices, coupon eligibility, cart totals, or payment status. A cache must never become the authority for financial or inventory correctness.",
        visualType: "compare",
        pairs: [
          { left: "Safe to Cache", right: "Category trees, product details, menus, static config", note: "High read/write ratio, bounded staleness acceptable" },
          { left: "Danger Zone", right: "Stock availability, payment status, coupon limits, cart totals", note: "Volatile or user-specific — SQL remains source of truth" }
        ]
      },
      {
        id: "m7-c4",
        tag: "Chapter 14 · Database Modelling",
        headline: "Database Constraints Are Business Protection",
        spoken: "Ecommerce is deeply relational and transaction-heavy. Don't rely on application checks alone—enforce invariants in the database with unique constraints on SKUs, order numbers, idempotency keys, and provider event IDs, plus positive-quantity checks and composite indexes matching real query plans.",
        visualType: "pills",
        items: [
          "UNIQUE(sku)", "UNIQUE(provider_event_id)", "UNIQUE(idempotency_key)",
          "CHECK(qty > 0)", "CHECK(amount >= 0)", "UNIQUE(sku_id, warehouse_id)",
          "INDEX(customer_id, created_at)", "INDEX(expires_at)"
        ]
      }
    ],
    quiz: [
      {
        question: "What is the 'dual-write problem' in ecommerce backends?",
        options: [
          "Writing to both a database and a message broker/Celery without atomicity—so a crash in between leaves them out of sync.",
          "Writing two order lines in a single SQL transaction.",
          "Using both PostgreSQL and Redis for read caching."
        ],
        correct: 0,
        explanation: "If the process crashes after DB commit but before Celery publish (or publishes before rollback), downstream events are lost or phantom. A Transactional Outbox commits both atomically."
      },
      {
        question: "Why isn't `transaction.on_commit()` alone a 100% cure for the dual-write problem?",
        options: [
          "It runs before the transaction commits.",
          "It prevents publishing before commit, but if the process crashes right after commit and before the broker receives the task, the task is still lost.",
          "Django does not support `on_commit()` with PostgreSQL."
        ],
        correct: 1,
        explanation: "`on_commit()` avoids pre-commit tasks, but only a durable Transactional Outbox survives a crash between commit and broker publication."
      }
    ],
    notes: [
      "Celery best practices: idempotent tasks, explicit timeouts, exponential backoff with jitter, queue-age monitoring, and dead-letter recovery.",
      "Avoid data mistakes: no product hard-deletes, no floats for money, no single stock count across warehouses, no overwriting payment attempts."
    ]
  },

  // =========================================================================
  // MODULE 8 — CHAPTERS 15–16
  // =========================================================================
  {
    id: "module-08",
    index: 8,
    chapters: "Ch 15–16",
    title: "API Design & Security Defense",
    shortTitle: "APIs & Security",
    accent: "#fb7185",
    audioFile: "interactive-video/audio/module-08.mp3",
    labTitle: "Interactive Ecommerce API Attack & Defense Console",
    labHint: "Launch 5 real-world ecommerce attacks (Price Tamper, IDOR, Coupon Brute-Force, Inventory Hoarding, Rogue Refund) and inspect how the backend stops them!",
    cues: [
      {
        id: "m8-c1",
        tag: "Chapter 15 · Use-Case APIs",
        headline: "Express Business Operations, Not Raw State Mutations",
        spoken: "Design ecommerce APIs around clear business operations—like checkout quote, place order, cancel order, issue refund, and receive webhook—never letting the client directly dictate internal states. Eliminate N-plus-one queries with select-related and prefetch-related, paginate lists, and attach idempotency keys to retryable writes.",
        visualType: "code",
        title: "Use-Case Oriented REST Endpoints",
        code: `POST   /api/checkout/quote/           # Estimate only (not a lock!)
POST   /api/orders/                   # Revalidates + Idempotency-Key
POST   /api/orders/{id}/cancel/       # Enforces domain transition
POST   /api/payments/{id}/refunds/    # Audited + role-restricted
POST   /api/webhooks/payment-provider/# Signature + UNIQUE event_id`
      },
      {
        id: "m8-c2",
        tag: "Chapter 15 · Quote vs Order",
        headline: "A Checkout Quote Is Not a Guarantee",
        spoken: "Understand the difference between a quote and an order. A checkout quote computes an expected breakdown, but prices or stock can change before the user clicks Buy. At order placement, always revalidate and either accept the current terms or return a clear conflict so the customer can review the change.",
        visualType: "compare",
        pairs: [
          { left: "POST /checkout/quote", right: "Non-binding Preview", note: "Calculates price, tax, shipping without committing" },
          { left: "POST /orders", right: "Authoritative Revalidation", note: "Re-checks price & stock; returns 409 Conflict if changed" }
        ]
      },
      {
        id: "m8-c3",
        tag: "Chapter 16 · Security & Abuse",
        headline: "Security Failures Directly Cost Money",
        spoken: "In ecommerce, security failures directly cost money. Enforce object-level authorization everywhere to stop IDOR attacks. Layer rate limits on login, OTP, coupon attempts, and checkout. Defend against coupon brute-forcing, card testing, inventory hoarding via repeated reservations, price manipulation, and ID enumeration.",
        visualType: "hazards",
        items: [
          { icon: "🔓", title: "IDOR / BOLA", desc: "Accessing `/api/orders/999` belonging to another customer." },
          { icon: "🎟️", title: "Coupon Brute Force", desc: "Automated guessing of promo codes without rate limiting." },
          { icon: "📦", title: "Inventory Hoarding", desc: "Bots locking up stock via endless unpaid reservations." },
          { icon: "💲", title: "Price Tampering", desc: "Modifying `total` or `discount` inside browser payloads." }
        ]
      },
      {
        id: "m8-c4",
        tag: "Chapter 16 · Staff Protection",
        headline: "Admin Actions Can Be More Dangerous Than Customer Endpoints",
        spoken: "Protect staff operations with equal rigor. Require MFA, least-privilege roles, and immutable audit logs for anyone who can edit prices, adjust inventory, issue refunds, cancel orders, export customer data, or touch payment settings.",
        visualType: "pills",
        items: [
          "Staff MFA", "Least-Privilege RBAC", "Audited Refunds",
          "Audited Stock Adjustments", "Strict CORS & CSRF", "Secrets Rotation",
          "Parameterized SQL", "Tested Backup Restores"
        ]
      }
    ],
    quiz: [
      {
        question: "What happens if a product's price increases between `POST /api/checkout/quote/` and `POST /api/orders/`?",
        options: [
          "The backend trusts the old quote amount sent by the frontend.",
          "The backend revalidates at order placement and returns a clear conflict (e.g., 409) so the customer reviews the updated total.",
          "The backend silently charges the customer the higher price without notice."
        ],
        correct: 1,
        explanation: "A quote is a preview, not a binding lock. Revalidate on order creation and surface any price/stock drift clearly."
      },
      {
        question: "Why is a CAPTCHA alone insufficient to stop ecommerce abuse?",
        options: [
          "Abuse spans API-level price tampering, IDOR, card testing, inventory hoarding, and refund abuse—requiring layered backend controls.",
          "CAPTCHAs slow down SQL indexes.",
          "CAPTCHAs only work on GET endpoints."
        ],
        correct: 0,
        explanation: "Defense in depth requires server-side validation, object ownership checks, rate limits, reservation caps, and audit trails."
      }
    ],
    notes: [
      "Never expose provider secrets, raw stack traces, or unnecessary PII in API responses or logs.",
      "Always pair authentication with object-level ownership checks (`order.customer_id == request.user.id`)."
    ]
  },

  // =========================================================================
  // MODULE 9 — CHAPTERS 17–21
  // =========================================================================
  {
    id: "module-09",
    index: 9,
    chapters: "Ch 17–21",
    title: "Testing, Observability, Scaling & Ops",
    shortTitle: "Testing & Scaling",
    accent: "#38bdf8",
    audioFile: "interactive-video/audio/module-09.mp3",
    labTitle: "Live Flash-Sale Load & Bottleneck Simulator",
    labHint: "Drag traffic from 50 to 5,000 RPS and toggle mitigations (DB Indexes, Read Cache, Checkout Throttle, Alerts) to watch latency and errors stabilize!",
    cues: [
      {
        id: "m9-c1",
        tag: "Chapter 17 · Testing Strategy",
        headline: "Test Money, Concurrency, Retries & Real DB Locks",
        spoken: "Happy-path unit tests are not enough. Test the scary cases: two buyers racing for the last unit, double-clicked orders, duplicate webhooks, expired reservations arriving after payment, and Celery tasks running twice. Run concurrency and transaction tests on your real PostgreSQL or SQL Server engine—SQLite hides locking behavior.",
        visualType: "pills",
        items: [
          "1. Unit (Pricing/States)", "2. Integration (TXNs/Celery)", "3. API Contracts",
          "4. E2E Purchase Flow", "5. Concurrency (Last Unit)", "6. Failure & Duplicate Retries",
          "7. Regression Suite", "Real PostgreSQL (Not SQLite!)"
        ]
      },
      {
        id: "m9-c2",
        tag: "Chapter 18 · Observability",
        headline: "Trace Every Order & Alert on Real Symptoms",
        spoken: "Track both business metrics—conversion, payment success, refunds, stockouts—and technical metrics like lock waits, queue age, and webhook latency. Correlate structured logs with request, order, payment attempt, provider reference, and shipment IDs. Alert on real symptoms—like paid orders stuck before fulfilment or negative inventory—backed by clear runbooks.",
        visualType: "code",
        title: "Structured Correlation Log (Safe — Zero Card/Secret Data)",
        code: `{
  "event": "payment_captured",
  "request_id": "req_9a8f",   "order_id": "ord_4091",
  "payment_attempt_id": "att_22", "provider_ref": "pm_88102",
  "task_id": "cel_77b",       "latency_ms": 142
}`
      },
      {
        id: "m9-c3",
        tag: "Chapter 19 · Performance & Flash Sales",
        headline: "Measure First & Scale the Actual Bottleneck",
        spoken: "Ecommerce traffic spikes violently during flash sales and campaigns. Measure latency percentiles, SQL query plans, and pool saturation first. Fix slow SQL and N-plus-one queries, cache safe reads, throttle checkout attempts, enforce per-customer limits, and never blindly add web workers when the database is already saturated.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Measure", sub: "p95/p99 & EXPLAIN" },
          { step: "2", label: "Fix SQL", sub: "Indexes & N+1" },
          { step: "3", label: "Cache Reads", sub: "Product Pages" },
          { step: "4", label: "Backpressure", sub: "Queue & Throttle" },
          { step: "5", label: "Scale Right", sub: "Fix Bottleneck" }
        ]
      },
      {
        id: "m9-c4",
        tag: "Chapters 20–21 · Admin Ops & Analytics",
        headline: "Admin Tools Are Product; Define Every Metric",
        spoken: "Treat admin and support tools as first-class product features tailored for warehouse, support, finance, and merchandising roles. Finally, in analytics, clarify exact definitions—whether 'sales' means ordered, paid, shipped, or settled—and offload heavy reports to replicas or materialized views so they never slow down live checkout.",
        visualType: "compare",
        pairs: [
          { left: "Admin & Ops", right: "Role-Specific Workflows", note: "Stuck-order tools, audited refunds, stock adjustments" },
          { left: "Analytics", right: "Explicit Metric Definitions", note: "Ordered vs Paid vs Shipped vs Settled + read replicas" }
        ]
      }
    ],
    quiz: [
      {
        question: "Why should critical inventory concurrency tests run against PostgreSQL/SQL Server rather than SQLite?",
        options: [
          "SQLite does not replicate PostgreSQL/SQL Server row-level locking, isolation levels, and deadlock behavior.",
          "SQLite cannot run inside pytest.",
          "SQLite doesn't support integer columns."
        ],
        correct: 0,
        explanation: "Testing concurrency on SQLite gives false confidence because locking semantics differ completely from production RDBMS engines."
      },
      {
        question: "During a flash sale, database CPU and lock waits hit 100%. What is the WORST knee-jerk reaction?",
        options: [
          "Adding checkout rate-limiting and queueing.",
          "Blindly scaling up dozens more application worker containers hitting the same saturated database.",
          "Precomputing and caching product read pages."
        ],
        correct: 1,
        explanation: "Adding more app workers onto an already saturated database increases connection contention and lock pile-ups, making the outage worse."
      }
    ],
    notes: [
      "Critical alerts: payment success drop, orders stuck pending payment, paid orders not entering fulfilment, reservations not expiring, negative inventory, settlement mismatch.",
      "Dashboards need alert owners and recovery runbooks."
    ]
  },

  // =========================================================================
  // MODULE 10 — CHAPTERS 22–30
  // =========================================================================
  {
    id: "module-10",
    index: 10,
    chapters: "Ch 22–30",
    title: "Mistakes, Roadmap & Final Mental Models",
    shortTitle: "Mastery & Models",
    accent: "#f59e0b",
    audioFile: "interactive-video/audio/module-10.mp3",
    labTitle: "20 Classic Mistakes Spotter, 7-Phase Roadmap & 12 Mental Models",
    labHint: "Switch between the 20 Mistakes checklist, 7-Phase Practice Roadmap, Pre-Ship Checklist, and flip through the 12 Final Mental Models!",
    cues: [
      {
        id: "m10-c1",
        tag: "Chapters 22–23 · Ask First, Avoid Pitfalls",
        headline: "Clarify Business Rules & Dodge the 20 Classic Mistakes",
        spoken: "Before writing code, ask the product questions: business model, tax rules, discount stacking, split shipments, and return windows. Knowing these prevents building the wrong system efficiently—and helps you avoid the twenty classic ecommerce mistakes, from trusting frontend totals and floats, to forgetting idempotency and premature microservices.",
        visualType: "hazards",
        items: [
          { icon: "🚫", title: "Trusting the Browser", desc: "Totals, discounts, stock, or payment redirects." },
          { icon: "🚫", title: "Floats & Mutable Prices", desc: "Using binary floats or skipping order price snapshots." },
          { icon: "🚫", title: "Missing Concurrency Guards", desc: "Unprotected stock updates & single combined status column." },
          { icon: "🚫", title: "Unreliable Async & Ops", desc: "Dual-write bugs, auto-restocking returns, zero stuck-order tools." }
        ]
      },
      {
        id: "m10-c2",
        tag: "Chapters 24–25 · Practical Roadmap",
        headline: "Master Ecommerce in 7 End-to-End Phases",
        spoken: "Don't try to master everything at once. Build one realistic single-merchant backend across seven phases: domain modelling, catalog and cart, decimal pricing and atomic inventory, idempotent checkout and state machines, sandbox payment webhooks, split fulfilment and returns, and finally production observability and recovery.",
        visualType: "pipeline",
        items: [
          { step: "P1", label: "Domain", sub: "Lifecycles" },
          { step: "P2", label: "Catalog/Cart", sub: "SKUs & Merge" },
          { step: "P3", label: "Price/Stock", sub: "Atomic Locks" },
          { step: "P4", label: "Orders", sub: "State Machine" },
          { step: "P5", label: "Payments", sub: "Webhooks" },
          { step: "P6", label: "Ship/Return", sub: "Partial Flows" },
          { step: "P7", label: "Prod Ready", sub: "Outbox & Alerts" }
        ]
      },
      {
        id: "m10-c3",
        tag: "Chapters 26–29 · Interviews, Onboarding & Checklist",
        headline: "How Senior Ecommerce Engineers Think",
        spoken: "In interviews or when joining an existing codebase, resist refactoring on day one. Trace one real order from request to delivery, map every inventory write path, inspect webhook handlers, and ask about the most common production incident. Remember: slightly slower checkout always beats double-charging a customer or overselling stock.",
        visualType: "table",
        headers: ["Situation", "Winning Approach"],
        rows: [
          ["System Design / Interview", "State the business invariant, failure mode, DB mechanism, and monitoring."],
          ["Joining Existing Codebase", "Trace 1 success, 1 failed payment, all stock write paths, & stuck-order tools."],
          ["Before Calling Feature Done", "Verify Business, Data, Integration, Security, Operations & Failure tests."]
        ]
      },
      {
        id: "m10-c4",
        tag: "Chapter 30 · Final Mental Models",
        headline: "12 Timeless Principles to Carry Into Production",
        spoken: "Carry these mental models into every ecommerce system you build: the cart is an intention while the order is an agreement; the browser is never authoritative; retries are normal and idempotency makes them safe; inventory is a concurrency problem; lifecycles are separate; database constraints protect invariants; and no feature is done until it can be observed, tested under failure, and recovered operationally.",
        visualType: "pills",
        items: [
          "1. Cart ≠ Order", "2. Never Trust Browser", "3. Redirect ≠ Webhook ≠ Settlement",
          "4. External Calls Fail", "5. Idempotency Makes Retries Safe", "6. Inventory = Concurrency",
          "7. Separate 4 Lifecycles", "8. Snapshot Historical Facts", "9. DB Constraints Protect Invariants",
          "10. Async = Recovery Duty", "11. Modular Monolith First", "12. Observe, Failure-Test, Recover"
        ]
      }
    ],
    quiz: [
      {
        question: "What is the best first-week strategy when joining an existing ecommerce backend team?",
        options: [
          "Immediately split the monolith into microservices.",
          "Trace real business flows (one successful order, one failed payment, all inventory write paths, webhooks, and stuck-order recovery).",
          "Rewrite the ORM models before reading webhook handlers."
        ],
        correct: 1,
        explanation: "Discover the real source of truth, state transitions, write paths, and operational pain points before proposing architectural changes."
      },
      {
        question: "What is the core engineering tradeoff in ecommerce backend development?",
        options: [
          "Correctness beats raw checkout speed: a slightly slower checkout is far better than double-charging, overselling, or losing a confirmed payment.",
          "Endpoint latency is always more important than transactional correctness.",
          "Caching everything in Redis solves all concurrency bugs."
        ],
        correct: 0,
        explanation: "Money and stock invariants are sacred—optimize safely without sacrificing transactional integrity or idempotency."
      }
    ],
    notes: [
      "Review all 22 interview questions in Ch 26 by framing each answer around: Business Invariant → Failure Scenario → DB Mechanism → Test & Monitor.",
      "Use Ch 29's 6-category reference checklist before marking any ecommerce feature production-ready."
    ]
  }
];
