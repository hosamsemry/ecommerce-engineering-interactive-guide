// Ecommerce Engineering Interactive Video — Fast-Paced Complete Course Data
// Covers ALL 30 chapters of ecommerce_engineering_complete_guide.md across
// 10 modules and 74 rapid kinetic visual beats (~10-15s per beat, ~1.5-2 min/module).

window.COURSE_META = {
  title: "Ecommerce Engineering",
  subtitle: "A Complete Interactive Video Guide for Backend & Software Engineers",
  sourceFile: "ecommerce_engineering_complete_guide.md",
  totalChapters: 30,
  voice: "en-US-BrianMultilingualNeural"
};

window.COURSE_MODULES = [
  // =========================================================================
  // MODULE 1 — CHAPTERS 1–2 (7 beats)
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
        tag: "Ch 1 · The 8-Step Purchase Flow",
        headline: "More Than a Catalog + Checkout Page",
        spoken: "Welcome to Ecommerce Engineering. An ecommerce backend coordinates eight processes that must always agree: discovery, selection, pricing, stock reservation, payment, order confirmation, fulfilment, and financial recording.",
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
        tag: "Ch 1 · Where Bugs Live",
        headline: "Hard Engineering Problems Happen at Boundaries",
        spoken: "The real bugs live at the boundaries between steps: concurrent buyers racing for the final unit, duplicate requests, late payment callbacks, external timeouts, partial failures, and post-order changes.",
        visualType: "hazards",
        items: [
          { icon: "⚡", title: "Concurrent Purchases", desc: "Two buyers racing for the final unit simultaneously." },
          { icon: "🔁", title: "Duplicate Requests", desc: "Double-clicks, retries, and repeated webhooks." },
          { icon: "⏱️", title: "Late Callbacks & Timeouts", desc: "External gateway succeeds after HTTP timeout." },
          { icon: "🧩", title: "Partial Failures", desc: "Split shipments, partial returns, and crashed workers." }
        ]
      },
      {
        id: "m1-c3",
        tag: "Ch 1 · System Architecture",
        headline: "13 Distinct Domains — Even in One Monolith",
        spoken: "Even inside a single Django monolith, keep thirteen domains distinct: Catalog, Pricing, Inventory, Cart, Checkout, Orders, Payments, Promotions, Shipping, Returns, Customer, Admin Operations, and Finance.",
        visualType: "diagram",
        diagramKey: "domain-arch"
      },
      {
        id: "m1-c4",
        tag: "Ch 2 · Catalog Vocabulary",
        headline: "Products, Variants, SKUs, Bundles & Preorders",
        spoken: "Speak the business language first. A Product is what customers browse, while a Variant has a unique SKU that owns physical stock. Also distinguish Bundles deducting component SKUs, Digital goods, Backorders, and Preorders.",
        visualType: "table",
        headers: ["Term", "Meaning", "Engineering Impact"],
        rows: [
          ["Product vs SKU", "Commercial item vs concrete sellable variant", "Inventory belongs to SKU, not Product"],
          ["Bundle / Kit", "Multiple items sold as one commercial offer", "Deducts stock from component SKUs"],
          ["Backorder / Preorder", "Accepted when out of stock / before launch", "Requires explicit fulfilment eligibility rules"]
        ]
      },
      {
        id: "m1-c5",
        tag: "Ch 2 · Order & Fulfilment Vocabulary",
        headline: "Cart, Order, Split Shipments, RMA & Refunds",
        spoken: "A Cart is mutable intention; an Order is a durable agreement with snapshotted Order Lines. Fulfilment can split into multiple Shipments, returns follow a controlled RMA workflow, and a Refund returns money—which is different from cancelling.",
        visualType: "pills",
        items: [
          "Cart (Mutable)", "Order (Durable Agreement)", "Order Line (Snapshot)",
          "Split Shipment", "Partial Fulfilment", "RMA (Return Auth)",
          "Refund ≠ Cancel", "Exchange"
        ]
      },
      {
        id: "m1-c6",
        tag: "Ch 2 · Commercial & Finance Vocabulary",
        headline: "GMV, Settlement, Reconciliation & Chargebacks",
        spoken: "In finance, Gross Merchandise Value is not the same as revenue or cash collected. Payment providers take fees and transfer net funds later during Settlement. Reconciliation matches your ledger against bank deposits and tracks disputed Chargebacks.",
        visualType: "compare",
        pairs: [
          { left: "GMV", right: "Settled Cash", note: "Total value sold vs net funds deposited after fees & refunds" },
          { left: "Payment Fee", right: "Reconciliation", note: "Provider cut vs verifying internal records match bank deposits" },
          { left: "Refund", right: "Chargeback", note: "Merchant-initiated return vs bank-forced cardholder dispute" }
        ]
      },
      {
        id: "m1-c7",
        tag: "Ch 1–2 · Core Mental Rule",
        headline: "Model Business Reality, Not Shortcuts",
        spoken: "Get these boundaries and terms right on day one—every clean schema, API, and state machine starts with accurate business vocabulary.",
        visualType: "compare",
        pairs: [
          { left: "Product", right: "Sellable SKU", note: "Never attach stock directly to a multi-variant Product" },
          { left: "Cancel", right: "Refund", note: "Stopping fulfilment and returning money are separate actions" }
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
  // MODULE 2 — CHAPTERS 3–4 (7 beats)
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
        tag: "Ch 3 · Catalogue Schema",
        headline: "Product, Variant, Options & Images",
        spoken: "A clean catalog separates Product—title, brand, categories, SEO—from ProductVariant, which holds the unique SKU, option values like size and color, barcode, weight, and dimensions. One product page can drive dozens of SKUs.",
        visualType: "table",
        headers: ["SKU", "Size", "Colour", "Owns"],
        rows: [
          ["TSHIRT-BLK-S", "S", "Black", "Price · Barcode · Stock · Weight"],
          ["TSHIRT-BLK-M", "M", "Black", "Price · Barcode · Stock · Weight"],
          ["TSHIRT-WHT-M", "M", "White", "Price · Barcode · Stock · Weight"]
        ]
      },
      {
        id: "m2-c2",
        tag: "Ch 3 · Flexible Attributes",
        headline: "Don't Over-Generalize Into Pure EAV",
        spoken: "Avoid blindly building an Entity-Attribute-Value schema for every field—it hurts filtering, indexing, and validation. Use ordinary typed SQL columns for frequent query fields, and flexible attributes only for genuine category-specific specs.",
        visualType: "compare",
        pairs: [
          { left: "Pure EAV Everywhere", right: "Typed Columns + Selective Flex", note: "Typed columns give fast indexes, constraints & clean reports" },
          { left: "Guessing Rules", right: "Clarifying Early", note: "Confirm multi-category, scheduled launches, digital goods & bundles" }
        ]
      },
      {
        id: "m2-c3",
        tag: "Ch 3 · Product Lifecycle",
        headline: "Archive or Discontinue — Never Hard-Delete",
        spoken: "Model explicit catalog lifecycles: draft, active, archived, and discontinued. Never treat SQL delete as the normal way to remove products, because historical orders still need to reference what was purchased.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Draft", sub: "Hidden / Editing" },
          { step: "2", label: "Active", sub: "Browsable & Sellable" },
          { step: "3", label: "Archived", sub: "Hidden, History Safe" },
          { step: "4", label: "Discontinued", sub: "Never Hard-Deleted!" }
        ]
      },
      {
        id: "m2-c4",
        tag: "Ch 4 · Pricing Rule Engine",
        headline: "Pricing Is Rules, Not Just qty * price",
        spoken: "Pricing is a rule engine covering list prices, sale prices, price lists, tiered quantities, and customer-specific rates. Confirm local order of operations and whether displayed prices are tax-inclusive or tax-exclusive.",
        visualType: "formula",
        lines: [
          { op: " ", label: "Subtotal", detail: "List / Sale / Price-List / Tiered unit price × qty" },
          { op: "−", label: "Item & Order Discounts", detail: "Priority & stacking rules" },
          { op: "+", label: "Shipping, Tax & Fees", detail: "Tax-inclusive vs tax-exclusive per local law" },
          { op: "=", label: "Amount Due", detail: "Defined rounding & precision — server owned", highlight: true }
        ]
      },
      {
        id: "m2-c5",
        tag: "Ch 4 · Money Representation",
        headline: "Never Use Binary Floats for Money",
        spoken: "Never use binary floating-point types for money. Always store fixed-precision Decimals—like Django DecimalField—or integer minor units like cents or piasters, always paired with an explicit currency code.",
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
        id: "m2-c6",
        tag: "Ch 4 · Discounts & Promotions",
        headline: "Validate Coupons & Stacking Strictly on the Server",
        spoken: "Promotions depend on dates, segments, first-order flags, minimum spend, payment method, per-customer caps, and global redemption limits. Define whether discounts can stack, and never trust a discount sent by the browser.",
        visualType: "pills",
        items: [
          "Coupon Code", "Start/End Window", "Customer Segment", "First-Order Flag",
          "Min Spend / Qty", "Payment/Ship Method", "Per-User Limit",
          "Global Cap", "Stacking Priority", "Server-Side Only"
        ]
      },
      {
        id: "m2-c7",
        tag: "Ch 4 · Historical Integrity",
        headline: "Snapshot the Agreed Price at Purchase Time",
        spoken: "When creating an order, freeze the SKU, name, unit price, quantity, discount allocation, tax rate, currency, and line total directly on the OrderLine. Never recalculate old orders from today's catalog.",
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
  // MODULE 3 — CHAPTER 5 (7 beats)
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
        tag: "Ch 5 · Basic Stock Model",
        headline: "Available = On Hand − Reserved",
        spoken: "Inventory is a concurrency problem, not a single counter. Separate On Hand physical stock, Reserved stock allocated to active checkouts, and Available stock—plus damaged, quarantined, or safety stock in real warehouses.",
        visualType: "formula",
        lines: [
          { op: " ", label: "On Hand", detail: "Physical units recorded at a warehouse location" },
          { op: "−", label: "Reserved", detail: "Temporarily allocated to active checkouts / orders" },
          { op: "=", label: "Available", detail: "Sellable now (excludes damaged / quarantined)", highlight: true }
        ]
      },
      {
        id: "m3-c2",
        tag: "Ch 5 · Auditability",
        headline: "Maintain an Append-Only Stock Movement Ledger",
        spoken: "A balance alone never explains how stock reached that number. Keep an auditable movement ledger logging SKU, location, quantity delta, reason, reference ID, timestamp, and actor for every receipt, sale, return, or damage adjustment.",
        visualType: "table",
        headers: ["Movement", "Delta", "Reference", "Source"],
        rows: [
          ["Purchase Receipt", "+10", "PO-1042", "Warehouse"],
          ["Order Fulfilment", "-2", "ORD-881", "Checkout"],
          ["Inspected Return", "+1", "RMA-204", "QC Staff"],
          ["Damage Write-off", "-1", "ADJ-019", "Supervisor"]
        ]
      },
      {
        id: "m3-c3",
        tag: "Ch 5 · The Concurrency Bug",
        headline: "Why Naive Read-Then-Write Oversells Stock",
        spoken: "Suppose stock is one and two buyers check out at the exact same millisecond. If both requests independently read available equals one before writing back, both succeed—and you oversold an item you don't have.",
        visualType: "hazards",
        items: [
          { icon: "👤", title: "Buyer A Reads", desc: "SELECT available → sees 1 unit available." },
          { icon: "👤", title: "Buyer B Reads", desc: "Before A commits, B also sees 1 unit available!" },
          { icon: "💥", title: "Both Commit", desc: "Both decrement stock → available hits -1 (Oversold!)." },
          { icon: "🛠️", title: "The Fix", desc: "Enforce atomicity inside PostgreSQL / SQL Server." }
        ]
      },
      {
        id: "m3-c4",
        tag: "Ch 5 · Row-Level Locking Sequence",
        headline: "Serialize Concurrent Buyers Inside SQL",
        spoken: "With PostgreSQL row-level locking via SELECT FOR UPDATE inside a transaction, Buyer A acquires the lock while Buyer B waits. Buyer A reserves the last unit; Buyer B wakes up, sees zero available, and gets a clean conflict.",
        visualType: "diagram",
        diagramKey: "inventory-lock"
      },
      {
        id: "m3-c5",
        tag: "Ch 5 · Four Defenses & The Redis Trap",
        headline: "Atomic Updates, Reservations & Don't Replace SQL With Redis",
        spoken: "You can also use an atomic conditional update—updating only where on hand minus reserved is sufficient and checking affected row count—or a centralized inventory service. Never casually use a Redis lock to replace SQL correctness.",
        visualType: "code",
        title: "Atomic Conditional Update + DB Check Constraint",
        code: `-- Atomic conditional update (assert rowcount == 1)
UPDATE inventory_balance
SET reserved = reserved + 1
WHERE sku_id = $1 AND warehouse_id = $2
  AND (on_hand - reserved) >= 1;

-- Backstop invariant in PostgreSQL:
ALTER TABLE inventory_balance
  ADD CONSTRAINT chk_non_negative_avail CHECK (on_hand >= reserved);`
      },
      {
        id: "m3-c6",
        tag: "Ch 5 · Reservation Expiry",
        headline: "Hold Temporarily — Release Unpaid Stock Automatically",
        spoken: "Reserve stock for a bounded checkout window. On confirmed payment, commit the deduction. On failure or timeout, a scheduled Celery job sweeps expired reservations and releases stock back to available.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Reserve (TTL)", sub: "Hold 15 Minutes" },
          { step: "2", label: "Pay Attempt", sub: "Stock Protected" },
          { step: "3a", label: "Paid", sub: "Commit & Deduct" },
          { step: "3b", label: "Expired", sub: "Celery Releases" }
        ]
      },
      {
        id: "m3-c7",
        tag: "Ch 5 · Multiple Warehouses",
        headline: "Model Per (SKU, Warehouse) — Not One Global Column",
        spoken: "Never assume one global product stock integer if you operate multiple locations. Track balances per SKU and warehouse, and decide warehouse selection, split fulfilment, transfers, and pick-shortage recovery upfront.",
        visualType: "compare",
        pairs: [
          { left: "product.stock = 5", right: "(sku_id, warehouse_id) Balance", note: "3 in Cairo + 2 in Alex changes shipping & split rules" },
          { left: "Implicit Routing", right: "Explicit Allocation Policy", note: "Decide split shipments, transfers & shortage fallback" }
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
  // MODULE 4 — CHAPTERS 6–7 (7 beats)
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
        tag: "Ch 6 · Cart Behaviour",
        headline: "The Cart Is Mutable — Never an Authoritative Order",
        spoken: "A cart can belong to an anonymous guest or logged-in account and merge after login. Because prices, stock, and product status change while a customer shops, treat cart contents as mutable and always revalidate.",
        visualType: "pills",
        items: [
          "Anonymous Session Cart", "Authenticated Cart", "Merge on Login",
          "Cross-Device Sync", "Inactive SKU Check", "Abandoned Cart Recovery"
        ]
      },
      {
        id: "m4-c2",
        tag: "Ch 6 · Checkout Responsibilities",
        headline: "Revalidate Everything & Calculate Totals on the Server",
        spoken: "At checkout, revalidate active SKUs, quantities, live prices, promotions, stock reservations, destination shipping serviceability, taxes, and currency. Return a clear price breakdown—never trust a total from the client.",
        visualType: "compare",
        pairs: [
          { left: "Client Quote", right: "Server Calculation", note: "Browser displays breakdown; backend owns final amount" },
          { left: "Stale Cart Price", right: "Checkout Revalidation", note: "Recheck active status, promo rules, shipping & tax" }
        ]
      },
      {
        id: "m4-c3",
        tag: "Ch 6 · Transaction Boundary Sequence",
        headline: "Commit DB Quickly — Call External Providers Outside the TXN",
        spoken: "Validate, recalculate, reserve stock, create snapshotted order lines, create a local payment attempt, and commit your database transaction BEFORE calling the payment provider. Never hold database locks across slow external network I/O.",
        visualType: "diagram",
        diagramKey: "checkout-txn"
      },
      {
        id: "m4-c4",
        tag: "Ch 7 · Order Lifecycle",
        headline: "Model Explicit Order Lifecycles — Not `is_paid`",
        spoken: "An order is a long-lived business record—never reduce it to a vague boolean like is-paid. Map clear transitions from pending payment to confirmed, processing, shipped, delivered, failed, or cancelled.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "PENDING_PAYMENT", sub: "Awaiting Confirmation" },
          { step: "2", label: "CONFIRMED", sub: "Payment Verified" },
          { step: "3", label: "PROCESSING", sub: "Pick & Pack" },
          { step: "4", label: "SHIPPED", sub: "Carrier Transit" },
          { step: "5", label: "DELIVERED", sub: "Completed / Returnable" }
        ]
      },
      {
        id: "m4-c5",
        tag: "Ch 7 · Separate State Dimensions",
        headline: "Keep Order, Payment, Fulfilment & Return States Independent",
        spoken: "Separate four independent state dimensions: Order status, Payment status, Fulfilment status, and Return status. A paid order can still be unfulfilled, a delivered order can enter a return, and a cancelled order may still need a refund.",
        visualType: "dimensions",
        dimensions: [
          { name: "Order Status", color: "#38bdf8", states: ["PENDING_PAYMENT", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] },
          { name: "Payment Status", color: "#34d399", states: ["PENDING", "AUTHORIZED", "CAPTURED", "FAILED", "PARTIALLY_REFUNDED", "REFUNDED"] },
          { name: "Fulfilment Status", color: "#fbbf24", states: ["UNFULFILLED", "PARTIALLY_FULFILLED", "FULFILLED"] },
          { name: "Return Status", color: "#f472b6", states: ["NONE", "REQUESTED", "APPROVED", "RECEIVED", "INSPECTED", "COMPLETED"] }
        ]
      },
      {
        id: "m4-c6",
        tag: "Ch 7 · Enforced Transitions & Audits",
        headline: "Reject Illegal Transitions & Log Full Status History",
        spoken: "Never allow arbitrary status updates from random endpoints. Enforce allowed transitions inside a domain service layer and append every change to a status history recording previous state, new state, actor, timestamp, and reason.",
        visualType: "code",
        title: "Domain Transition Guard + Status History",
        code: `ALLOWED_TRANSITIONS = {
    "PENDING_PAYMENT": {"CONFIRMED", "PAYMENT_FAILED", "CANCELLED"},
    "CONFIRMED":       {"PROCESSING", "CANCELLED"},
    "PROCESSING":      {"SHIPPED", "CANCELLED"},
    "SHIPPED":         {"DELIVERED", "DELIVERY_FAILED"},
}
# Every valid transition writes an immutable StatusHistory audit row`
      },
      {
        id: "m4-c7",
        tag: "Ch 7 · Order Line Quantities",
        headline: "Track Line-Level Quantities for Partial Flows",
        spoken: "On each OrderLine, track ordered, fulfilled, cancelled, returned, and refunded quantities with strict invariants—so partial shipments and partial refunds always reconcile cleanly.",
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
  // MODULE 5 — CHAPTER 8 (7 beats)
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
        tag: "Ch 8 · Payment Lifecycle",
        headline: "Intent, Authorization, Capture, Void, Refund & Settlement",
        spoken: "Payments are the most failure-prone ecommerce integration. Master the core terms: Payment Intent creates a session, Authorization reserves funds, Capture collects them, Void cancels before capture, Refund returns collected funds, and Settlement pays out net of fees.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Intent", sub: "Provider Session" },
          { step: "2", label: "Authorize", sub: "Funds Reserved" },
          { step: "3", label: "Capture", sub: "Funds Collected" },
          { step: "4", label: "Void / Refund", sub: "Cancel or Return" },
          { step: "5", label: "Settlement", sub: "Net Bank Payout" }
        ]
      },
      {
        id: "m5-c2",
        tag: "Ch 8 · Recommended Data Model",
        headline: "One Order Can Have Many Attempts & Partial Refunds",
        spoken: "Never assume one order equals one gateway call. Model four tables: Payment for the logical record, PaymentAttempt for each retry, PaymentEvent for incoming webhooks, and Refund for full or partial money returns.",
        visualType: "table",
        headers: ["Model", "Role", "Key Protection"],
        rows: [
          ["Payment", "Logical payment for an order", "Tracks overall payment lifecycle"],
          ["PaymentAttempt", "Each try with a provider", "Unique internal ID + Idempotency-Key + provider_ref"],
          ["PaymentEvent", "Incoming webhook audit log", "UNIQUE(provider_event_id) blocks duplicates"],
          ["Refund", "Full or partial refund record", "Amount, currency, reason, actor, provider ref"]
        ]
      },
      {
        id: "m5-c3",
        tag: "Ch 8 · Golden Rule",
        headline: "Never Trust the Browser Redirect Alone",
        spoken: "A customer landing on slash payment slash success proves nothing—they could tamper with the URL, or close their tab after paying. Treat redirects purely as a UI signal; confirm payment via signed webhook or server-to-server lookup.",
        visualType: "hazards",
        items: [
          { icon: "🌐", title: "Browser Redirect", desc: "UX signal only — user can close tab or spoof URL." },
          { icon: "🔐", title: "Signed Webhook", desc: "Verify HMAC signature + amount + currency + order." },
          { icon: "🔍", title: "Server Status Lookup", desc: "Fallback verification when webhooks are delayed." },
          { icon: "⚡", title: "Async Follow-up", desc: "Trigger emails & fulfilment via outbox post-commit." }
        ]
      },
      {
        id: "m5-c4",
        tag: "Ch 8 · Webhook Chaos Sequence",
        headline: "Webhooks Arrive Duplicate, Delayed & Out of Order",
        spoken: "Design webhooks assuming every event can arrive five times, late, or out of order. Verify the signature, insert the provider event ID under a unique database constraint, and safely no-op duplicates.",
        visualType: "diagram",
        diagramKey: "payment-webhook"
      },
      {
        id: "m5-c5",
        tag: "Ch 8 · Database-Backed Idempotency",
        headline: "Enforce Uniqueness in SQL — Not Just In-Memory",
        spoken: "If payment succeeded arrives five times, your system must never dispatch five shipments or deduct stock five times. A database unique constraint on provider event ID beats application-only check-then-insert logic under races.",
        visualType: "code",
        title: "Idempotent Webhook Transaction",
        code: `with transaction.atomic():
    event, created = PaymentEvent.objects.get_or_create(
        provider_event_id=payload["id"],  # UNIQUE in PostgreSQL
        defaults={"safe_meta": safe_meta},
    )
    if not created:
        return HttpResponse(status=200)   # Safe duplicate no-op

    verify_amount_and_currency(attempt, payload)
    confirm_payment_and_emit_outbox(attempt)`
      },
      {
        id: "m5-c6",
        tag: "Ch 8 · Payment Reconciliation",
        headline: "Webhooks Alone Are Not an Accounting Strategy",
        spoken: "Build scheduled reconciliation comparing internal payment attempts, provider transactions, net settlements, refunds, chargebacks, and bank deposits. Reconciliation catches missed callbacks, amount mismatches, and operational mistakes.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Internal Attempts", sub: "Your SQL Ledger" },
          { step: "2", label: "Provider Txns", sub: "Gateway Report" },
          { step: "3", label: "Settlements", sub: "Net of Fees" },
          { step: "4", label: "Bank Deposits", sub: "Exceptions Flagged" }
        ]
      },
      {
        id: "m5-c7",
        tag: "Ch 8 · PCI Security & Regional Gateways",
        headline: "Never Store Card Numbers & Know Your Exact Provider Mode",
        spoken: "Never store raw card numbers or CVV, use tokenized or hosted checkout, keep secrets out of logs, and audit refunds. For regional gateways like Paymob, verify your exact integration mode—hosted checkout, wallet, card, or cash—rather than assuming uniform behavior.",
        visualType: "pills",
        items: [
          "Zero Raw PAN / CVV", "Hosted / Tokenized Fields", "HTTPS Everywhere",
          "Secrets Out of Logs", "Audited Refund Permissions", "PCI DSS Scope",
          "Verify Exact Paymob / Provider Mode"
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
  // MODULE 6 — CHAPTERS 9–12 (8 beats)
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
        tag: "Ch 9 · Shipping Rules",
        headline: "Calculate Shipping Fees Server-Side From Trusted Rules",
        spoken: "Shipping is its own domain covering delivery zones, free-shipping thresholds, scheduled delivery, carrier selection, labels, and cash on delivery. Always calculate fees on the server from destination, weight, speed, COD fees, and remote surcharges.",
        visualType: "pills",
        items: [
          "Delivery Zones", "Weight & Dimensions", "Free-Ship Threshold",
          "Same-Day / Scheduled", "COD Fee", "Remote Surcharge",
          "Carrier Labels", "Server-Calculated Only"
        ]
      },
      {
        id: "m6-c2",
        tag: "Ch 9 · Split Fulfilment & Carrier Webhooks",
        headline: "Shipment Is Not the Same as Order",
        spoken: "One order can split into multiple shipments across carriers or warehouses, each with its own tracking number and delivery events. Handle carrier webhooks just as defensively as payment webhooks: authenticate, deduplicate, and map external states.",
        visualType: "compare",
        pairs: [
          { left: "1 Order", right: "N Shipments", note: "Each package owns carrier, tracking number & delivery status" },
          { left: "Raw Carrier Event", right: "Defensive Webhook Handler", note: "Verify, deduplicate, tolerate delays & map internal state" }
        ]
      },
      {
        id: "m6-c3",
        tag: "Ch 10 · RMA & Inspection Flow",
        headline: "Inspect Returned Goods Before Restocking",
        spoken: "Returns follow a nine-step controlled workflow: request, eligibility window, approval, pickup, receipt, and warehouse inspection. Never automatically restock returned items until inspection confirms they are sellable rather than damaged or missing.",
        visualType: "diagram",
        diagramKey: "rma-flow"
      },
      {
        id: "m6-c4",
        tag: "Ch 10 · Return & Refund Edge Cases",
        headline: "Clarify Partial Returns, Coupons & COD Refunds",
        spoken: "Decide the hard return questions upfront: partial line quantities, who pays return shipping, whether original shipping is refundable, how partial returns affect coupons, and how cash-on-delivery orders get refunded.",
        visualType: "hazards",
        items: [
          { icon: "📦", title: "Partial Line Returns", desc: "Returning 1 of 3 units on a discounted order line." },
          { icon: "🎟️", title: "Coupon Recalculation", desc: "Order drops below minimum spend after partial return." },
          { icon: "💵", title: "COD Refunds", desc: "Bank transfer, wallet credit, or store voucher workflow." },
          { icon: "🚚", title: "Shipping Refundability", desc: "Clarify original & return shipping cost ownership." }
        ]
      },
      {
        id: "m6-c5",
        tag: "Ch 11 · Customers & Authorization",
        headline: "Accounts, Guest Checkout & Strict Object Ownership",
        spoken: "Support registration, password resets, saved addresses, wishlists, guest checkout, and account anonymization. Enforce object-level authorization in every backend query—never rely on the frontend to stop one customer viewing another's order.",
        visualType: "code",
        title: "Backend Object-Level Authorization (Django)",
        code: `# GOOD: Scope every query to the authenticated customer
order = get_object_or_404(
    Order.objects.prefetch_related("lines", "shipments"),
    id=order_id,
    customer=request.user,  # Prevents IDOR / BOLA!
)`
      },
      {
        id: "m6-c6",
        tag: "Ch 11 · Address Modelling",
        headline: "Snapshot Order Addresses So History Never Mutates",
        spoken: "When a customer edits their saved address after moving, old orders must never silently change. Snapshot the shipping and billing address directly on the order or preserve immutable address versions.",
        visualType: "snapshot",
        leftTitle: "Saved Address Book (Edited)",
        leftItems: ["Street: 99 New Nile Ave, Cairo", "Updated: Today"],
        rightTitle: "Historical Order #1042 (Snapshot)",
        rightItems: ["Shipped To: 12 Old Tahrir St, Cairo", "Preserved immutably for carrier & audit proof"]
      },
      {
        id: "m6-c7",
        tag: "Ch 12 · Search & Discovery",
        headline: "A Search Engine Is a Derived Read Model",
        spoken: "SQL handles small catalogs fine. At scale, Elasticsearch or OpenSearch powers full-text search, facets, synonyms, and typo tolerance. Remember: the search index is a derived read model, never truth—plan for reliable reindexing and eventual consistency.",
        visualType: "compare",
        pairs: [
          { left: "PostgreSQL / SQL", right: "Authoritative Source of Truth", note: "Owns canonical catalog, pricing & stock" },
          { left: "OpenSearch / Elastic", right: "Derived Read Model", note: "Facets, synonyms, typos — rebuildable via reindex" }
        ]
      },
      {
        id: "m6-c8",
        tag: "Ch 12 · Pagination Strategy",
        headline: "Prefer Cursor / Keyset Pagination at Scale",
        spoken: "Offset pagination is simple but becomes slow at deep pages and duplicates or skips rows while catalogs change. Use cursor or keyset pagination for large catalogs and feeds.",
        visualType: "compare",
        pairs: [
          { left: "OFFSET 10000 LIMIT 20", right: "Cursor / Keyset Pagination", note: "Avoids scanning 10,000 rows & prevents shifting duplicates" }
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
  // MODULE 7 — CHAPTERS 13–14 (8 beats)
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
        tag: "Ch 13 · Modular Monolith",
        headline: "Start With a Modular Monolith & 4 Clean Layers",
        spoken: "Start with a modular monolith—separate Django apps with clean boundaries and no circular imports. Keep business logic out of views, serializers, signals, and model save methods by layering API, Application Services, Domain rules, and Infrastructure.",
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
        tag: "Ch 13 · Microservices Reality",
        headline: "Split Only for Measurable Need — Not Hype",
        spoken: "Only extract a microservice for measurable reasons: independent scaling, separate deployment ownership, distinct security boundaries, or team structure. Microservices add network failures, distributed transactions, and observability overhead.",
        visualType: "compare",
        pairs: [
          { left: "Premature Microservices", right: "Modular Monolith First", note: "Avoids distributed transactions & network failure tax early" },
          { left: "Valid Split Trigger", right: "Measurable Boundary Need", note: "Independent scale, security isolation, or dedicated team" }
        ]
      },
      {
        id: "m7-c3",
        tag: "Ch 13 · Sync vs Async Work",
        headline: "Design Every Celery Task as At-Least-Once & Idempotent",
        spoken: "Keep bounded customer answers synchronous, and offload emails, invoices, carrier polling, indexing, expiry sweeps, and reconciliation to Celery. Design tasks as idempotent with timeouts, exponential backoff with jitter, and dead-letter recovery.",
        visualType: "pills",
        items: [
          "Emails & SMS", "PDF Invoices", "Search Indexing", "Reservation Expiry",
          "Reconciliation", "Idempotent Tasks", "Backoff + Jitter", "Dead-Letter Queue"
        ]
      },
      {
        id: "m7-c4",
        tag: "Ch 13 · Dual-Write vs Outbox Sequence",
        headline: "Eliminate Lost Events With Transactional Outbox",
        spoken: "Watch out for the dual-write bug: if your process crashes between committing an order and publishing a Celery task, the event vanishes forever. A Transactional Outbox commits the order and outbox event atomically in one SQL transaction.",
        visualType: "diagram",
        diagramKey: "outbox-seq"
      },
      {
        id: "m7-c5",
        tag: "Ch 13 · Outbox Implementation",
        headline: "Why `on_commit()` Isn't Enough for Critical Events",
        spoken: "Django's transaction on-commit prevents tasks firing before commit, yet still has a crash window between commit and broker delivery. Writing an OutboxEvent row and relaying with FOR UPDATE SKIP LOCKED closes that gap completely.",
        visualType: "code",
        title: "Atomic Outbox Write (Django + PostgreSQL)",
        code: `with transaction.atomic():
    order = Order.objects.create(...)
    OutboxEvent.objects.create(
        event_type="ORDER_CONFIRMED",
        aggregate_id=order.id,
        payload={"order_id": str(order.id)},
    )
# Relay polls PENDING rows (FOR UPDATE SKIP LOCKED) → Broker → DELIVERED`
      },
      {
        id: "m7-c6",
        tag: "Ch 13 · Caching Strategy",
        headline: "Cache Read Models — Never Financial or Stock Truth",
        spoken: "Cache category trees, product read models, menus, and shipping zones with clear TTLs. Be cautious caching stock availability, customer-specific prices, coupon eligibility, cart totals, or payment status—caches are never authoritative.",
        visualType: "compare",
        pairs: [
          { left: "Safe to Cache", right: "Category trees, product details, menus, config", note: "High read ratio; bounded staleness acceptable" },
          { left: "Never Authoritative", right: "Stock, payment status, coupon caps, cart totals", note: "SQL transactions remain single source of truth" }
        ]
      },
      {
        id: "m7-c7",
        tag: "Ch 14 · Database Constraints",
        headline: "Constraints Are Your Last Line of Business Protection",
        spoken: "Application validation improves error messages, while database constraints protect invariants against concurrency races and alternate code paths: unique SKUs, unique order numbers, unique idempotency and webhook keys, and positive-quantity checks.",
        visualType: "pills",
        items: [
          "UNIQUE(sku)", "UNIQUE(order_number)", "UNIQUE(provider_event_id)",
          "UNIQUE(idempotency_key)", "UNIQUE(sku_id, warehouse_id)",
          "CHECK(qty > 0)", "CHECK(amount >= 0)", "Valid Foreign Keys"
        ]
      },
      {
        id: "m7-c8",
        tag: "Ch 14 · Indexes, Isolation & Data Mistakes",
        headline: "Index Real Queries & Master Transactions",
        spoken: "Index for actual query plans—such as customer order history, operations status queues, and reservation expiry—while remembering every index costs write speed. Understand isolation levels, lock ordering, and deadlocks, and never overwrite payment attempts.",
        visualType: "table",
        headers: ["Hot Query Pattern", "Recommended Index"],
        rows: [
          ["Customer Order History", "(customer_id, created_at DESC)"],
          ["Ops Stuck-Order Queue", "(order_status, created_at)"],
          ["Inventory Lookup & Lock", "UNIQUE (sku_id, warehouse_id)"],
          ["Reservation Sweeper", "(status, expires_at)"]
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
  // MODULE 8 — CHAPTERS 15–16 (7 beats)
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
        tag: "Ch 15 · Use-Case Oriented APIs",
        headline: "Expose Business Operations — Never Raw Internal State",
        spoken: "Design APIs around explicit business operations—catalog listing, cart mutations, checkout quote, order placement, cancel, refund, shipments, returns, and provider webhooks—so clients never directly mutate internal status fields.",
        visualType: "code",
        title: "Use-Case Oriented REST Endpoints",
        code: `POST   /api/checkout/quote/           # Non-binding preview
POST   /api/orders/                   # Revalidates + Idempotency-Key
POST   /api/orders/{id}/cancel/       # Enforces domain transition
POST   /api/payments/{id}/refunds/    # Audited + role-restricted
POST   /api/webhooks/payment-provider/# HMAC + UNIQUE event_id`
      },
      {
        id: "m8-c2",
        tag: "Ch 15 · Quote vs Order",
        headline: "A Checkout Quote Is a Preview, Not a Lock",
        spoken: "A checkout quote computes an expected total, but price or stock can still change before checkout completes. Always revalidate at order placement and return a clear conflict if terms changed so the customer can review.",
        visualType: "compare",
        pairs: [
          { left: "POST /checkout/quote", right: "Non-binding Preview", note: "Calculates price, tax, shipping without reserving" },
          { left: "POST /orders", right: "Authoritative Revalidation", note: "Re-checks price & stock; returns 409 Conflict on drift" }
        ]
      },
      {
        id: "m8-c3",
        tag: "Ch 15 · API Engineering Checklist",
        headline: "Kill N+1 Queries, Version Cleanly & Enforce Idempotency",
        spoken: "Validate types and currencies strictly, keep error formats consistent, paginate lists, kill N-plus-one queries with select-related and prefetch-related, apply idempotency on retryable writes, rate-limit expensive routes, and never leak secrets or stack traces.",
        visualType: "pills",
        items: [
          "Strict Validation", "Object Ownership", "Consistent Errors", "Pagination",
          "select_related / prefetch_related", "Idempotency Keys", "Rate Limits", "Zero Secret Leaks"
        ]
      },
      {
        id: "m8-c4",
        tag: "Ch 16 · Core Security Controls",
        headline: "Security Failures Directly Cost Money",
        spoken: "Ecommerce handles accounts, addresses, and financial flows. Enforce authentication plus object-level checks against IDOR, strong password hashing, HTTPS, CSRF and strict CORS, parameterized SQL, secrets rotation, and tested backup restores.",
        visualType: "pills",
        items: [
          "Auth + IDOR / BOLA Checks", "Strong Password Hash", "HTTPS & Secure Cookies",
          "CSRF & Strict CORS", "Parameterized SQL", "Secrets Rotation",
          "Least-Privilege DB User", "Tested Backup Restores"
        ]
      },
      {
        id: "m8-c5",
        tag: "Ch 16 · Common Ecommerce Abuse",
        headline: "Defend Against Real Financial & Bot Attacks",
        spoken: "Plan for real-world abuse: coupon brute-forcing, account takeover, card testing, fake orders, inventory hoarding through repeated reservations, price manipulation, refund abuse, automated scraping, wallet abuse, and ID enumeration.",
        visualType: "hazards",
        items: [
          { icon: "🔓", title: "IDOR & Enumeration", desc: "Guessing `/orders/1042` belonging to another customer." },
          { icon: "🎟️", title: "Coupon Brute Force", desc: "Bots hammering promo codes without rate limits." },
          { icon: "📦", title: "Inventory Hoarding", desc: "Bots locking up limited SKUs via unpaid reservations." },
          { icon: "💳", title: "Card Testing & Tampering", desc: "Stolen-card probes & altered client price payloads." }
        ]
      },
      {
        id: "m8-c6",
        tag: "Ch 16 · Protect Staff Operations",
        headline: "Admin Endpoints Carry Higher Blast Radius Than Customer APIs",
        spoken: "Restrict who can edit prices, adjust stock, issue refunds, cancel orders, export customer PII, or modify payment settings. Require MFA for staff and record an immutable audit trail of who did what and when.",
        visualType: "table",
        headers: ["Privileged Action", "Required Controls"],
        rows: [
          ["Issue Refund / Price Change", "RBAC role + MFA + Immutable Audit Log"],
          ["Manual Stock Adjustment", "Mandatory reason code + StockMovement actor"],
          ["Customer Data Export / Gateway Config", "Strict least-privilege + approval & alert"]
        ]
      },
      {
        id: "m8-c7",
        tag: "Ch 16 · Defense in Depth",
        headline: "Use Layered Controls — Never Rely on CAPTCHA Alone",
        spoken: "A CAPTCHA alone will never save a vulnerable backend. Layer server-side calculation, database constraints, rate limiting, reservation caps, RBAC, and audit logging together.",
        visualType: "layers",
        layers: [
          { name: "Edge Layer", desc: "TLS, WAF, bot detection & IP/account rate limits", color: "#38bdf8" },
          { name: "API & Auth Layer", desc: "Object-level ownership, RBAC, CSRF/CORS, strict schemas", color: "#fbbf24" },
          { name: "Domain & DB Layer", desc: "Server-side pricing, reservation caps, UNIQUE constraints, audit logs", color: "#34d399" }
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
  // MODULE 9 — CHAPTERS 17–21 (8 beats)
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
        tag: "Ch 17 · 7 Layers of Testing",
        headline: "Go Far Beyond Happy-Path Unit Tests",
        spoken: "The highest-value ecommerce tests protect money, concurrency, retries, and state machines across seven layers: unit, integration, API contract, end-to-end, concurrency, failure-injection, and regression tests.",
        visualType: "pills",
        items: [
          "1. Unit (Pricing/States)", "2. Integration (TXNs/Celery)", "3. API Contracts",
          "4. End-to-End Flow", "5. Concurrency (Last Unit)", "6. Failure & Duplicate Retries",
          "7. Regression Suite"
        ]
      },
      {
        id: "m9-c2",
        tag: "Ch 17 · Production-Like Testing",
        headline: "Test Concurrency on Real PostgreSQL — Not SQLite",
        spoken: "Explicitly test racing for the final unit or last coupon, double-clicked orders, duplicate webhooks, payment confirming after reservation expiry, and tasks running twice. Run transaction tests on real PostgreSQL or SQL Server—SQLite hides real locking behavior.",
        visualType: "hazards",
        items: [
          { icon: "⚡", title: "Last-Unit & Last-Coupon Race", desc: "Two concurrent checkouts hitting real PostgreSQL locks." },
          { icon: "🔁", title: "Duplicate Webhook & Celery", desc: "Same callback or worker task delivered multiple times." },
          { icon: "⏱️", title: "Late Confirmation", desc: "Payment succeeds after reservation TTL expired or tab closed." },
          { icon: "🗄️", title: "Real DB Engine", desc: "Use PostgreSQL + provider sandboxes, not SQLite mocks." }
        ]
      },
      {
        id: "m9-c3",
        tag: "Ch 18 · Metrics & Correlation IDs",
        headline: "Trace Every Purchase Across API, DB, Worker & Gateway",
        spoken: "Monitor business metrics—orders, conversion, payment success, refunds, stockouts—alongside technical metrics like lock waits, pool usage, queue age, and webhook latency. Correlate structured logs with request, order, payment attempt, provider reference, and shipment IDs—never logging card data or secrets.",
        visualType: "code",
        title: "Structured Correlation Log (Zero Card/Secret Data)",
        code: `{
  "event": "payment_captured",
  "request_id": "req_9a8f",   "order_id": "ord_4091",
  "payment_attempt_id": "att_22", "provider_ref": "pm_88102",
  "shipment_id": "shp_119",   "task_id": "cel_77b"
}`
      },
      {
        id: "m9-c4",
        tag: "Ch 18 · Alerts & Runbooks",
        headline: "Alert on Real Business Symptoms With Clear Ownership",
        spoken: "Alert on symptoms that actually hurt customers: payment success dropping, orders stuck pending payment, paid orders not entering fulfilment, reservations not expiring, growing queue age, negative stock, or settlement drift—each backed by an owner and recovery runbook.",
        visualType: "pills",
        items: [
          "Payment Success Drop", "Stuck Pending Payment", "Paid Not Fulfilled",
          "Reservations Not Expiring", "Queue Age Spike", "Webhook Failures",
          "Negative Inventory", "Settlement Mismatch"
        ]
      },
      {
        id: "m9-c5",
        tag: "Ch 19 · Performance Optimization",
        headline: "Measure First — Fix SQL & N+1 Before Scaling Hardware",
        spoken: "Traffic spikes sharply on paydays, campaigns, and seasonal sales. Measure RPS, p95 and p99 latency, query counts, and pool saturation first. Fix slow SQL using execution plans, eliminate N-plus-one queries, paginate, cache safe reads, and move non-critical work to background jobs.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Measure", sub: "p95/p99 & EXPLAIN" },
          { step: "2", label: "Fix SQL", sub: "Indexes & N+1" },
          { step: "3", label: "Cache Reads", sub: "Safe Catalog Pages" },
          { step: "4", label: "Async Jobs", sub: "Offload Slow Work" },
          { step: "5", label: "Scale Right", sub: "Fix Real Bottleneck" }
        ]
      },
      {
        id: "m9-c6",
        tag: "Ch 19 · Flash-Sale Engineering",
        headline: "Apply Backpressure — Never Blindly Add Workers Over a Saturated DB",
        spoken: "Flash sales hammer inventory and checkout simultaneously. Protect the database with checkout queueing or throttling, atomic reservations, per-customer purchase limits, bot protection, precomputed product pages, and clear out-of-stock UX. Never blindly add app workers onto an already saturated database.",
        visualType: "compare",
        pairs: [
          { left: "Adding 50 App Workers", right: "Queueing + Cache + Rate Limits", note: "More workers on a saturated DB multiply connection & lock pile-ups" }
        ]
      },
      {
        id: "m9-c7",
        tag: "Ch 20 · Admin, Operations & Support",
        headline: "Treat the Admin System as a First-Class Product",
        spoken: "Operations is part of the product, not an afterthought. Design role-specific screens and permissions for warehouse staff, customer support, finance, merchandising, and admins—covering stock adjustments, stuck orders, provider references, partial refunds, shipments, and audit logs.",
        visualType: "pills",
        items: [
          "Warehouse Ops", "Customer Support", "Finance & Refunds",
          "Merchandising", "Stuck-Order Queue", "Audit History", "Role-Scoped RBAC"
        ]
      },
      {
        id: "m9-c8",
        tag: "Ch 21 · Analytics & Reporting",
        headline: "Define Every Metric Explicitly & Protect Primary SQL",
        spoken: "Operational queries and analytics behave very differently. State exact metric definitions—whether 'sales' means ordered, paid, shipped, or settled—and run heavy reports on read replicas, materialized views, or a warehouse instead of your primary checkout database.",
        visualType: "compare",
        pairs: [
          { left: "Ambiguous 'Sales'", right: "Ordered vs Paid vs Shipped vs Settled", note: "Every report must state its exact financial definition" },
          { left: "Heavy BI on Primary DB", right: "Read Replicas / Materialized Views", note: "Keeps live checkout fast while serving analytics" }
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
  // MODULE 10 — CHAPTERS 22–30 (8 beats)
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
    labHint: "Switch between the 20 Mistakes checklist, 7-Phase Practice Roadmap, and flip through the 12 Final Mental Models — plus open the 🎯 Interview (22) tab!",
    cues: [
      {
        id: "m10-c1",
        tag: "Ch 22 · Product Decisions First",
        headline: "Ask the Business Questions Before Writing Code",
        spoken: "Prevent building the wrong system efficiently by clarifying four areas upfront: business model, commercial rules like tax and stacking, operational rules like split shipments and warehouses, and technical constraints like peak spikes and privacy.",
        visualType: "table",
        headers: ["Area", "Must-Ask Questions"],
        rows: [
          ["Business Model", "B2C/B2B/marketplace? Physical/digital? Multi-currency? Guest checkout?"],
          ["Commercial Rules", "Tax-inclusive? Discount stacking? Cancellation, return window, COD, capture timing?"],
          ["Operational Rules", "How many warehouses? Split orders? Shortage fallback? Refund approvers?"],
          ["Technical Constraints", "Catalog size, traffic spikes, availability SLA, privacy, existing infra?"]
        ]
      },
      {
        id: "m10-c2",
        tag: "Ch 23 · Common Engineering Mistakes",
        headline: "Dodge the 20 Classic Ecommerce Pitfalls",
        spoken: "Avoid the twenty classic mistakes: trusting frontend totals or payment redirects, using floats, skipping snapshots, unprotected stock updates, one combined status column, dual-write bugs, auto-restocking returns, ignoring partial refunds, and premature microservices.",
        visualType: "hazards",
        items: [
          { icon: "🚫", title: "Trusting the Browser", desc: "Totals, discounts, shipping, stock, or payment redirects." },
          { icon: "🚫", title: "Floats & Mutable History", desc: "Binary floats, no price snapshots, or deleting catalog SKUs." },
          { icon: "🚫", title: "Missing Locks & Idempotency", desc: "Unprotected stock, duplicate webhooks, single status field." },
          { icon: "🚫", title: "Broken Ops & Async", desc: "Dual-write loss, auto-restocking returns, zero stuck-order tools." }
        ]
      },
      {
        id: "m10-c3",
        tag: "Ch 24 · 7-Phase Learning Roadmap",
        headline: "Master Ecommerce End-to-End Across 7 Phases",
        spoken: "Learn ecommerce by building one store across seven focused phases: domain lifecycles, catalog and cart, decimal pricing and atomic inventory, idempotent checkout and state machines, sandbox payments, split fulfilment and returns, and production readiness.",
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
        id: "m10-c4",
        tag: "Ch 25 · Practice Project Blueprint",
        headline: "Build a Realistic Single-Merchant Django + PostgreSQL Backend",
        spoken: "Use Django, DRF, PostgreSQL, Redis, Celery, Docker Compose, and real concurrency tests. Measure success with twelve concrete acceptance criteria—like preventing duplicate orders on retries, never restocking damaged returns, and recovering failed jobs.",
        visualType: "code",
        title: "Clean Modular Monolith Project Layout",
        code: `ecommerce/
  config/
  apps/      # accounts, catalog, pricing, inventory, carts,
             # checkout, orders, payments, shipping, returns, audit
  shared/    # money, idempotency, integrations, events (outbox)
  tests/     # unit, API, real-PostgreSQL concurrency & failure tests`
      },
      {
        id: "m10-c5",
        tag: "Ch 26 · Interview Mastery",
        headline: "Answer Every Interview Question With a 4-Part Framework",
        spoken: "When answering any of the twenty-two ecommerce interview questions—open the Interview tab right here to practice all of them—structure every answer in four parts: the business invariant, the failure scenario, the database mechanism, and how you test and monitor it.",
        visualType: "pipeline",
        items: [
          { step: "01", label: "Invariant", sub: "Business Rule" },
          { step: "02", label: "Failure Mode", sub: "Race / Retry / Crash" },
          { step: "03", label: "DB Mechanism", sub: "Lock / Unique / Outbox" },
          { step: "04", label: "Test & Monitor", sub: "Real DB + Alerts" }
        ]
      },
      {
        id: "m10-c6",
        tag: "Ch 27 · Existing Codebase Onboarding",
        headline: "First Week on an Existing Codebase: Trace Before Refactoring",
        spoken: "When joining an ecommerce team, never start by rewriting the architecture. Spend week one tracing one successful order, one failed payment, every inventory write path, webhook signatures, Celery retries, and how support staff recover stuck orders.",
        visualType: "pills",
        items: [
          "Draw Browse→Delivery Flow", "Map Sources of Truth", "Trace 1 Success + 1 Failure",
          "Find All Stock Write Paths", "Read Webhook Handlers", "Inspect Celery Retries",
          "Check Stuck-Order Recovery", "Ask About Top Incidents"
        ]
      },
      {
        id: "m10-c7",
        tag: "Ch 28–29 · Priorities & Pre-Ship Checklist",
        headline: "Correctness Beats Raw Speed — Check All 6 Gates Before Shipping",
        spoken: "With an existing backend foundation, prioritize order states, stock concurrency, payment idempotency, pricing, and async recovery. Remember: slightly slower checkout always beats double-charging or overselling. Before shipping any feature, verify Business, Data, Integration, Security, Operations, and Failure Tests.",
        visualType: "pills",
        items: [
          "1. Business Correctness", "2. Data & Snapshot Integrity", "3. Integration Reliability",
          "4. Security & Ownership", "5. Ops & Manual Recovery", "6. Real-DB Failure Tests"
        ]
      },
      {
        id: "m10-c8",
        tag: "Ch 30 · 12 Final Mental Models",
        headline: "Carry These 12 Principles Into Every Production System",
        spoken: "Remember these twelve mental models: the cart is intention while the order is an agreement; the browser is never authoritative; redirects, webhooks, and settlements are different evidence; retries need idempotency; inventory is concurrency; lifecycles are separate; snapshot history; enforce invariants in SQL; start modular; and ship only what you can observe, failure-test, and recover.",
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
      "Review all 22 interview questions in the 🎯 Interview (22) tab by framing each answer around: Business Invariant → Failure Scenario → DB Mechanism → Test & Monitor.",
      "Use Ch 29's 6-category reference checklist before marking any ecommerce feature production-ready."
    ]
  }
];
