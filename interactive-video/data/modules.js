// Ecommerce Engineering Interactive Video — Deep-Dive Complete Course Data
// Covers ALL 30 chapters of ecommerce_engineering_complete_guide.md across
// 10 modules and 95 kinetic visual beats (~16-24s per beat, ~2.5-3.5 min/module)
// with worked examples, concurrency mechanics, failure recovery, and 30 scenario quizzes.

window.COURSE_META = {
  title: "Ecommerce Engineering",
  subtitle: "A Complete Interactive Video Guide for Backend & Software Engineers",
  sourceFile: "ecommerce_engineering_complete_guide.md",
  totalChapters: 30,
  voice: "en-US-BrianMultilingualNeural"
};

window.COURSE_MODULES = [
  // =========================================================================
  // MODULE 1 — CHAPTERS 1–2 (9 beats)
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
        spoken: "Welcome to Ecommerce Engineering. An ecommerce backend coordinates eight processes that must always agree: discovery, selection, pricing, stock reservation, payment, order confirmation, fulfilment, and financial recording. Every step produces a fact that downstream systems depend on.",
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
        spoken: "Most production incidents do not happen inside a single CRUD form. They happen at the boundaries between steps: two buyers racing for the final unit, retried requests duplicating orders, a gateway succeeding after your HTTP timeout, or a warehouse shipping only half a cart.",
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
        headline: "13 Distinct Domains — Clear Write Ownership",
        spoken: "Even inside a single Django monolith, keep thirteen domains distinct with strict write ownership. Catalog describes products, but never owns stock counts. Cart holds temporary intention, but never owns payment state. Clear boundaries stop one shortcut from corrupting money or inventory.",
        visualType: "diagram",
        diagramKey: "domain-arch"
      },
      {
        id: "m1-c4",
        tag: "Ch 2 · Catalog Vocabulary",
        headline: "Product Is What You Browse — SKU Owns Stock",
        spoken: "Speak the business language first. A Product is the commercial page customers browse, with title, brand, and description. A Variant has a unique SKU that represents one concrete sellable combination, such as Size Medium in Black, and owns physical stock and barcodes.",
        visualType: "table",
        headers: ["Term", "Meaning", "Engineering Impact"],
        rows: [
          ["Product", "Commercial grouping shown on store page", "Owns title, brand, SEO, category links"],
          ["Variant / SKU", "Concrete sellable unit (e.g. TSHIRT-BLK-M)", "Owns inventory balance, barcode, weight"],
          ["Digital Good", "Non-physical entitlement or license key", "Skips shipping; needs instant provisioning"]
        ]
      },
      {
        id: "m1-c5",
        tag: "Ch 2 · Tricky Sellable Types",
        headline: "How Bundles, Backorders & Preorders Actually Work",
        spoken: "Three catalog types trip up almost every backend team. A Bundle should rarely have its own independent stock counter: its sellable quantity is the minimum across its component SKUs, and checkout must reserve every component atomically. A Backorder accepts orders while temporarily out of stock, whereas a Preorder sells before launch and often authorizes payment now but captures only on shipment.",
        visualType: "table",
        headers: ["Type", "How Stock Works", "Key Operational Rule"],
        rows: [
          ["Bundle / Kit", "avail = min(floor(comp_avail / needed))", "Reserve & deduct all component SKUs atomically"],
          ["Backorder", "Stock is 0 now; replenishment incoming", "Set explicit cap + promised restock ETA"],
          ["Preorder", "Product not launched yet", "Watch payment auth expiry (often ~7 days)"]
        ]
      },
      {
        id: "m1-c6",
        tag: "Ch 2 · Order & Fulfilment Vocabulary",
        headline: "Cart, Order, Split Shipments, RMA & Refunds",
        spoken: "A Cart is mutable shopping intention whose prices can still change. An Order is a durable commercial agreement with frozen Order Lines. Fulfilment can split one order into multiple Shipments, returns follow a controlled RMA workflow, and a Refund returns money, which is completely separate from cancelling.",
        visualType: "pills",
        items: [
          "Cart (Mutable)", "Order (Durable Agreement)", "Order Line (Snapshot)",
          "Split Shipment", "Partial Fulfilment", "RMA (Return Auth)",
          "Refund ≠ Cancel", "Exchange"
        ]
      },
      {
        id: "m1-c7",
        tag: "Ch 2 · Worked Finance Example",
        headline: "Why GMV ≠ Revenue ≠ Settled Cash",
        spoken: "Finance vocabulary confuses many engineers, so trace one hundred-dollar order. Gross Merchandise Value is one hundred dollars. Subtract a ten-dollar coupon to get ninety dollars in net sales. Add fourteen dollars in VAT collected for the tax authority, and the customer pays one hundred four dollars. After a three-dollar gateway fee, only one hundred one dollars lands in your bank two days later at Settlement.",
        visualType: "formula",
        lines: [
          { op: " ", label: "GMV (Gross Sales)", detail: "$100.00 sticker value before discounts" },
          { op: "−", label: "Promo Discount", detail: "-$10.00 coupon → $90.00 net revenue" },
          { op: "+", label: "VAT Collected", detail: "+$14.00 owed to tax authority → $104.00 gross paid" },
          { op: "−", label: "Gateway Fee", detail: "-$3.00 provider cut → $101.00 Settled Cash (T+2)", highlight: true }
        ]
      },
      {
        id: "m1-c8",
        tag: "Ch 2 · Refunds vs Chargebacks",
        headline: "Reconciliation & Why Chargebacks Hurt Twice",
        spoken: "A Refund is merchant-initiated and planned. A Chargeback is a bank-forced cardholder dispute where the bank pulls funds back automatically and charges a dispute fee, even after delivery. Scheduled Reconciliation compares your internal ledger against gateway reports and bank deposits so missing payouts or silent chargebacks never go unnoticed.",
        visualType: "compare",
        pairs: [
          { left: "Merchant Refund", right: "Bank Chargeback", note: "Planned money return vs forced reversal + dispute fee + evidence deadline" },
          { left: "Payment Captured", right: "Settled in Bank", note: "Gateway confirms today; net cash arrives days later minus fees" }
        ]
      },
      {
        id: "m1-c9",
        tag: "Ch 1–2 · Core Mental Rule",
        headline: "Model Business Reality, Not Shortcuts",
        spoken: "Every bug you prevent later starts with naming and separating concepts accurately on day one. Never store stock on a parent Product, never equate cancelling with refunding, and never report gross cash as net revenue.",
        visualType: "compare",
        pairs: [
          { left: "Parent Product", right: "Concrete Sellable SKU", note: "Stock, barcodes & component bundles live at SKU level" },
          { left: "Stop Fulfilment (Cancel)", right: "Return Money (Refund)", note: "An unpaid order cancels with no refund; a delivered return refunds without cancelling" }
        ]
      }
    ],
    quiz: [
      {
        question: "You sell a 'Starter Desk Bundle' containing 1 Lamp (5 available) and 2 Cables (3 available). What is the bundle's real sellable quantity?",
        options: [
          "3 bundles, because 3 is the smallest raw stock count among the components.",
          "1 bundle, because 2 cables are required per bundle and floor(3 / 2) = 1.",
          "5 bundles, because the lamp is the primary parent product."
        ],
        correct: 1,
        explanation: "A bundle's availability is min(floor(component_available / qty_needed)). With 3 cables and 2 needed per bundle, only 1 complete bundle can be fulfilled—and all components must be reserved atomically."
      },
      {
        question: "A customer pays $104 total ($100 item, -$10 promo, +$14 VAT) and the gateway deducts a $3 fee before depositing $101 two days later. Which statement is true?",
        options: [
          "GMV is $101 because that is the net cash deposited into the merchant bank.",
          "Net revenue is $104 because VAT is part of merchant revenue.",
          "GMV ($100), net sales ($90), gross cash collected ($104), and settled bank cash ($101) are four distinct financial numbers."
        ],
        correct: 2,
        explanation: "Mixing up GMV, net revenue, tax liability, gross collected cash, and net settled payout creates broken finance reports and tax miscalculations."
      },
      {
        question: "How does a Chargeback differ from a standard Refund in backend operations?",
        options: [
          "A Chargeback is initiated by the cardholder's bank, forcibly pulls funds plus a dispute fee, and requires tracking dispute state and evidence.",
          "A Chargeback is simply a partial refund issued before shipment.",
          "A Chargeback only happens on Cash-on-Delivery orders."
        ],
        correct: 0,
        explanation: "Refunds are merchant-initiated; Chargebacks are bank-forced card disputes that hit your settlement balance asynchronously and must be tracked in reconciliation."
      }
    ],
    notes: [
      "Even in a monolith, enforce strict domain write ownership across Catalog, Pricing, Inventory, Orders, Payments, Fulfilment, Returns, and Finance.",
      "Bundle availability = min(floor(component_avail / needed_qty)); always reserve all component SKUs atomically in one transaction.",
      "Always separate GMV, net revenue, VAT/tax liability, gross cash collected, provider fees, settled bank deposits, refunds, and chargebacks."
    ]
  },

  // =========================================================================
  // MODULE 2 — CHAPTERS 3–4 (9 beats)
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
        spoken: "A clean catalog separates Product—title, brand, categories, and SEO—from ProductVariant, which holds the unique SKU, option values like size and color, barcode, weight, and dimensions. One product page can cleanly drive dozens of concrete SKUs.",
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
        headline: "Why Pure EAV Hurts SQL — Use Typed Columns + JSONB",
        spoken: "Why do senior engineers warn against pure Entity-Attribute-Value tables? Storing every attribute as key-value strings forces ugly multi-way self-joins to filter by brand, price, and size, breaks numeric range comparisons like RAM greater than sixteen, and disables database type constraints. Instead, use normal typed SQL columns for shared queryable fields, and PostgreSQL JSONB or sparse category tables only for genuine category-specific specs.",
        visualType: "compare",
        pairs: [
          { left: "Pure EAV Table", right: "Typed Columns + JSONB", note: "Avoids 5-way self-joins & string-sorting bugs ('9' > '16'!)" },
          { left: "No Type Safety", right: "CHECK + GIN Indexes", note: "Core fields stay strongly typed; category specs stay flexible" }
        ]
      },
      {
        id: "m2-c3",
        tag: "Ch 3 · Product Lifecycle",
        headline: "Archive or Discontinue — Never Hard-Delete",
        spoken: "Model explicit catalog lifecycles: draft, active, archived, and discontinued. Never treat SQL delete as the normal way to remove products, because historical orders, invoices, returns, and support audits still need to know exactly what was sold.",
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
        spoken: "Pricing is a deterministic pipeline covering list prices, sale prices, B2B price lists, tiered quantities, and customer-specific rates. Confirm your country's legal order of operations and whether displayed catalog prices are tax-inclusive or tax-exclusive before writing a single calculation.",
        visualType: "formula",
        lines: [
          { op: " ", label: "Subtotal", detail: "List / Sale / Price-List / Tiered unit price × qty" },
          { op: "−", label: "Item & Order Discounts", detail: "Explicit priority, caps & stacking rules" },
          { op: "+", label: "Shipping, Tax & Fees", detail: "Tax-inclusive vs tax-exclusive per local law" },
          { op: "=", label: "Amount Due", detail: "Centralized rounding — 100% server owned", highlight: true }
        ]
      },
      {
        id: "m2-c5",
        tag: "Ch 4 · Worked Tax & Proration Math",
        headline: "Discount-Before-Tax, Tax-Inclusive & Penny Allocation",
        spoken: "Small calculation differences create legal and accounting bugs. On a one-hundred-dollar item with twenty percent off and fourteen percent VAT, applying the discount before tax produces ninety-one dollars and twenty cents—very different from discounting after tax. For tax-inclusive prices like one hundred fourteen dollars, extract VAT by dividing by one point one four. And when splitting a ten-dollar order coupon across three items, allocate pennies explicitly to each line so partial refunds sum to the exact penny.",
        visualType: "table",
        headers: ["Pricing Trap", "Worked Example", "Backend Rule"],
        rows: [
          ["Discount vs Tax Order", "($100 − $20) × 1.14 = $91.20", "Confirm local VAT rule: discount pre-tax vs post-tax"],
          ["Tax-Inclusive Extract", "$114 gross → $114 / 1.14 = $100 net + $14 VAT", "Never multiply inclusive price by 0.14 directly!"],
          ["Penny Remainder", "$10 coupon across 3 equal lines → $3.34, $3.33, $3.33", "Allocate remainder deterministically across OrderLines"]
        ]
      },
      {
        id: "m2-c6",
        tag: "Ch 4 · Money Representation",
        headline: "Decimal or Minor Units — Plus Zero & 3-Decimal Currencies",
        spoken: "Never use binary floating-point types for money because zero point one plus zero point two drifts in IEEE seven-fifty-four binary arithmetic. Use fixed-precision Decimals or integer minor units paired with an explicit currency code. Watch out for non-cent currencies too: Japanese Yen has zero decimal places, while Kuwaiti and Bahraini Dinars have three—so centralize currency scale and rounding mode inside one shared Money helper.",
        visualType: "code",
        title: "Safe Money Representation & Currency Scales",
        code: `# BAD: binary float drift
>>> 0.1 + 0.2
0.30000000000000004  # ❌ Accounting mismatch!

# GOOD: fixed Decimal or minor units + explicit currency & scale
# USD/EGP = 2 decimals | JPY = 0 decimals | KWD/BHD = 3 decimals
amount   = models.DecimalField(max_digits=14, decimal_places=3)
currency = models.CharField(max_length=3)  # "USD", "EGP", "KWD"
# Centralize ROUND_HALF_UP in one shared Money value object`
      },
      {
        id: "m2-c7",
        tag: "Ch 4 · Discounts & Promotions",
        headline: "Validate Eligibility & Stacking Strictly on the Server",
        spoken: "Promotions depend on active dates, customer segments, first-order flags, minimum spend, eligible categories, payment method, and stacking priority. Never accept a discount percentage or coupon validity boolean from the browser—re-evaluate every rule on the server.",
        visualType: "pills",
        items: [
          "Coupon Code", "Start/End Window", "Customer Segment", "First-Order Flag",
          "Min Spend / Qty", "Payment/Ship Method", "Stacking Priority", "Server-Side Only"
        ]
      },
      {
        id: "m2-c8",
        tag: "Ch 4 · Coupon Concurrency Race",
        headline: "Protect Global & Per-User Promo Caps Inside SQL",
        spoken: "Here is a classic hidden race condition: a single-use VIP coupon or a flash promo capped at one hundred redemptions. If ten concurrent checkouts read redemption count in Python and all see ninety-nine, all ten succeed and blow past your budget. Protect global caps with an atomic conditional SQL update, and enforce per-customer limits with a unique database constraint on coupon ID plus customer ID.",
        visualType: "code",
        title: "Race-Safe Coupon Redemption in PostgreSQL",
        code: `-- 1. Atomic global cap check (assert rowcount == 1)
UPDATE promotions_coupon
SET redeemed_count = redeemed_count + 1
WHERE code = $1 AND is_active = TRUE
  AND redeemed_count < max_redemptions;

-- 2. Per-customer once-only protection
CREATE UNIQUE INDEX uniq_coupon_customer
  ON promotions_redemption (coupon_id, customer_id);`
      },
      {
        id: "m2-c9",
        tag: "Ch 4 · Historical Integrity",
        headline: "Snapshot Price, Tax & Prorated Discount on Every Line",
        spoken: "When creating an order, freeze the SKU, title, unit price, quantity, prorated discount allocation, tax rate, currency, and net line total directly on each OrderLine. Never recalculate historical orders from today's catalog—especially when issuing partial refunds months later.",
        visualType: "snapshot",
        leftTitle: "Live Catalog (Mutable)",
        leftItems: ["SKU: TSHIRT-BLK-M", "Current Price: $35.00 (updated today)"],
        rightTitle: "OrderLine #4091 (Immutable Snapshot)",
        rightItems: ["SKU: TSHIRT-BLK-M | Agreed Unit: $25.00", "Prorated Discount: -$5.00 | Tax (14%): $2.80", "Currency: USD | Net Line Total: $22.80"]
      }
    ],
    quiz: [
      {
        question: "Why does a pure Entity-Attribute-Value (EAV) table hurt ecommerce catalog queries at scale?",
        options: [
          "Filtering across multiple attributes requires repeated self-joins, and storing values as untyped text breaks numeric range queries and SQL constraints.",
          "PostgreSQL limits tables to three columns when using EAV.",
          "EAV tables cannot store SKU strings."
        ],
        correct: 0,
        explanation: "Use typed SQL columns for common filterable fields (brand, price, status, weight) and reserve JSONB or category attribute tables for sparse, category-specific specs."
      },
      {
        question: "A tax-inclusive product sells for $114.00 in a region with 14% VAT. What is the exact net price and VAT portion?",
        options: [
          "Net $98.04 and VAT $15.96 (114 × 0.14).",
          "Net $100.00 and VAT $14.00 (114 / 1.14 = 100).",
          "Net $114.00 and VAT $15.96 added on top."
        ],
        correct: 1,
        explanation: "In tax-inclusive pricing, the gross price already equals net × (1 + tax_rate), so net = gross / 1.14 = $100.00 and VAT = $14.00."
      },
      {
        question: "A marketing campaign launches a coupon capped at 100 total uses. What prevents 120 concurrent buyers from redeeming it simultaneously?",
        options: [
          "Checking `if coupon.redeemed_count < 100` in the Django view before saving the order.",
          "An atomic conditional SQL UPDATE (`WHERE redeemed_count < max_redemptions`) inside the checkout transaction plus a UNIQUE constraint for per-user caps.",
          "Hiding the coupon input box on the frontend once 100 orders exist."
        ],
        correct: 1,
        explanation: "Python-side check-then-increment suffers from a TOCTOU race under concurrent traffic. Enforcing the cap atomically inside PostgreSQL guarantees exact limits."
      }
    ],
    notes: [
      "Hybrid catalog schema: strongly typed SQL columns for common filters + PostgreSQL JSONB (with GIN index) or category spec tables for sparse attributes.",
      "Always define discount-before-tax vs after-tax, tax-inclusive extraction (gross / (1 + rate)), penny-remainder allocation across OrderLines, and currency decimal scales (0 for JPY, 2 for USD/EGP, 3 for KWD).",
      "Enforce global and per-customer promo limits atomically in SQL (`WHERE redeemed_count < max_redemptions` + `UNIQUE(coupon_id, customer_id)`)."
    ]
  },

  // =========================================================================
  // MODULE 3 — CHAPTER 5 (10 beats)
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
        spoken: "A balance alone never explains how stock reached that number. Keep an append-only movement ledger logging SKU, warehouse location, quantity delta, reason, reference ID, timestamp, and actor for every receipt, sale, return, or damage write-off.",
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
        spoken: "Suppose stock is one and two buyers check out at the exact same millisecond. If both requests independently read available equals one in Python before writing back, both pass the check, both commit, and you oversell an item you do not have.",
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
        spoken: "With PostgreSQL row-level locking via SELECT FOR UPDATE inside a transaction, Buyer A acquires an exclusive lock on the SKU row while Buyer B waits. Buyer A reserves the last unit and commits; Buyer B wakes up, reads the updated balance of zero, and gets a clean conflict.",
        visualType: "diagram",
        diagramKey: "inventory-lock"
      },
      {
        id: "m3-c5",
        tag: "Ch 5 · Atomic SQL & The Redis Lock Trap",
        headline: "Atomic Conditional Updates — And Why Redis Locks Fail Alone",
        spoken: "You can also reserve stock with a single atomic conditional UPDATE that checks on hand minus reserved is sufficient and asserts affected row count equals one, backed by a SQL CHECK constraint. Why shouldn't a Redis lock replace SQL correctness? If Worker A pauses for garbage collection or a network stall, its Redis lock TTL expires, Worker B acquires the lock, and both write to SQL—overselling unless you enforce fencing tokens or database invariants.",
        visualType: "code",
        title: "Atomic Conditional Update + DB Check Constraint",
        code: `-- Atomic conditional update (assert rowcount == 1)
UPDATE inventory_balance
SET reserved = reserved + $3
WHERE sku_id = $1 AND warehouse_id = $2
  AND (on_hand - reserved) >= $3;

-- Hard SQL backstop (survives Redis stalls & app bugs):
ALTER TABLE inventory_balance
  ADD CONSTRAINT chk_non_negative_avail CHECK (on_hand >= reserved);`
      },
      {
        id: "m3-c6",
        tag: "Ch 5 · Multi-Item Cart Deadlocks",
        headline: "Prevent Deadlocks With Canonical Lock Ordering",
        spoken: "Here is a subtle trap with SELECT FOR UPDATE when carts contain multiple items. Suppose Buyer A checks out SKU one then SKU two, while Buyer B checks out SKU two then SKU one at the exact same instant. A locks one and waits for two; B locks two and waits for one—instant PostgreSQL deadlock! The one-line fix is canonical lock ordering: always sort cart lines by SKU ID and warehouse ID ascending before locking rows.",
        visualType: "diagram",
        diagramKey: "deadlock-order"
      },
      {
        id: "m3-c7",
        tag: "Ch 5 · Reservation Expiry",
        headline: "Hold Temporarily — Sweep Unpaid Stock Safely",
        spoken: "Reserve stock for a bounded checkout window, such as ten or fifteen minutes. On confirmed payment, commit the deduction from both on hand and reserved. If unpaid when the timer expires, a scheduled Celery sweeper locks expired reservation rows using FOR UPDATE SKIP LOCKED, marks them expired, and releases stock back to available atomically.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Reserve (TTL)", sub: "Hold 10–15 Min" },
          { step: "2", label: "Pay Attempt", sub: "Stock Protected" },
          { step: "3a", label: "Paid", sub: "Commit Deduction" },
          { step: "3b", label: "Expired", sub: "SKIP LOCKED Sweep" }
        ]
      },
      {
        id: "m3-c8",
        tag: "Ch 5 · Hardest Real-World Edge Case",
        headline: "What If Payment Succeeds AFTER Reservation Expired?",
        spoken: "Now consider the hardest real-world race: a buyer submits payment at minute fourteen fifty-nine, the sweeper expires their reservation at minute fifteen, another buyer takes the last unit, and the payment success webhook arrives at minute fifteen zero-five! Never crash the webhook or silently ignore captured money. Inside the webhook transaction, try to re-reserve available stock; if stock is truly zero, record the payment as CAPTURED, flag the order as PAID OUT OF STOCK for ops, and trigger an alternate warehouse allocation or automated refund plus apology.",
        visualType: "code",
        title: "Handling Late Payment Confirmation Safely",
        code: `# Inside payment_succeeded webhook transaction:
if reservation.status == "ACTIVE":
    commit_reservation(reservation)         # Normal path
elif try_atomic_reserve(order.lines):       # Stock still exists!
    commit_new_reservation(order)
else:
    # Money WAS captured — never crash or drop the webhook!
    mark_payment_captured(order)
    order.transition("PAID_OUT_OF_STOCK")   # Ops alert / auto-refund`
      },
      {
        id: "m3-c9",
        tag: "Ch 5 · Multiple Warehouses",
        headline: "Model Per (SKU, Warehouse) — Not One Global Column",
        spoken: "Never store one global stock integer if you operate multiple warehouses or stores. Three units in Cairo plus two in Alexandria cannot fulfil a five-unit single-package promise without split shipping or a stock transfer. Model balances per SKU and warehouse, and decide allocation priority, split fulfilment, and pick-shortage fallbacks upfront.",
        visualType: "compare",
        pairs: [
          { left: "product.stock = 5", right: "(sku_id, warehouse_id) Balance", note: "3 in Cairo + 2 in Alex changes shipping fee & split rules" },
          { left: "Implicit Routing", right: "Explicit Allocation Policy", note: "Define nearest-warehouse, split-order & shortage recovery rules" }
        ]
      },
      {
        id: "m3-c10",
        tag: "Ch 5 · Inventory Invariants Checklist",
        headline: "Four Guards That Guarantee Zero Silent Oversells",
        spoken: "Combine four defenses together: database CHECK constraints so available can never go negative, canonical lock ordering on multi-SKU carts, an append-only StockMovement ledger for audits, and a graceful late-payment recovery path when reservations expire.",
        visualType: "pills",
        items: [
          "CHECK (on_hand >= reserved)", "ORDER BY (sku_id, warehouse_id)",
          "Atomic Reservation Expiry", "Late-Payment Recovery Path",
          "Append-Only Movement Ledger", "Per-Warehouse Balances"
        ]
      }
    ],
    quiz: [
      {
        question: "Two shoppers check out simultaneously: Alice has [SKU-A, SKU-B] and Bob has [SKU-B, SKU-A]. Both use `SELECT ... FOR UPDATE`. What can happen and how do you prevent it?",
        options: [
          "A PostgreSQL deadlock (40P01) occurs because each holds one row while waiting on the other; prevent it by sorting rows by (sku_id, warehouse_id) before locking.",
          "PostgreSQL automatically merges both transactions into one shared reservation.",
          "Using Redis TTL locks completely eliminates the deadlock without sorting."
        ],
        correct: 0,
        explanation: "Canonical lock ordering (`ORDER BY sku_id, warehouse_id ASC`) guarantees every transaction acquires locks in the exact same order, making circular deadlock waits impossible."
      },
      {
        question: "Why can a plain Redis distributed lock (without SQL invariants) still allow overselling?",
        options: [
          "Redis cannot store string keys longer than 16 bytes.",
          "If Worker A stalls (GC pause or network hiccup) past the Redis lock TTL, Worker B acquires the lock and both workers commit decrements to SQL.",
          "Redis locks only work on read queries, not writes."
        ],
        correct: 1,
        explanation: "A timed lock outside the database does not enforce SQL invariants when a holder pauses past its lease. Always enforce stock correctness inside PostgreSQL via atomic updates or row locks plus CHECK constraints."
      },
      {
        question: "A customer pays right as their 15-minute reservation expires; another buyer takes the last unit before the payment_succeeded webhook arrives. What should the webhook handler do?",
        options: [
          "Return HTTP 500 so the payment provider retries forever until stock is restocked.",
          "Ignore the webhook because the reservation is expired.",
          "Record the payment as CAPTURED, attempt re-reservation if stock exists, and if truly out of stock flag the order PAID_OUT_OF_STOCK for ops recovery or automated refund."
        ],
        correct: 2,
        explanation: "Never drop captured money or crash the webhook in an infinite retry loop. Persist the captured payment and route the shortage into an explicit operational recovery flow."
      }
    ],
    notes: [
      "Always lock multi-SKU carts in canonical order (`ORDER BY sku_id, warehouse_id ASC`) to eliminate PostgreSQL deadlocks (40P01).",
      "Redis locks cannot replace SQL transactional invariants because GC pauses or network stalls can outlive the lock TTL.",
      "Design for late payment confirmation after reservation expiry: attempt re-reserve, and if 0 available, persist CAPTURED payment + transition to PAID_OUT_OF_STOCK for ops recovery / auto-refund."
    ]
  },

  // =========================================================================
  // MODULE 4 — CHAPTERS 6–7 (9 beats)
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
        tag: "Ch 6 · Cart Behaviour & Merge Rules",
        headline: "The Cart Is Mutable — Define Explicit Login Merge Rules",
        spoken: "A cart belongs to either an anonymous guest session or a logged-in customer. When a guest signs in, define explicit merge rules: if the same SKU exists in both carts, sum quantities while clamping to available stock and per-order limits, drop discontinued items with a visible notice, and retire the guest cart atomically.",
        visualType: "pills",
        items: [
          "Guest Session Cart", "Authenticated Cart", "Sum & Clamp on Merge",
          "Drop Inactive SKUs", "Cross-Device Sync", "Always Revalidate"
        ]
      },
      {
        id: "m4-c2",
        tag: "Ch 6 · Checkout Responsibilities",
        headline: "Revalidate Everything & Calculate Totals on the Server",
        spoken: "At checkout, revalidate active SKUs, quantities, live prices, promotions, stock reservations, destination shipping serviceability, taxes, and currency. Return a clear price breakdown and never trust a subtotal, discount, or shipping fee sent from the browser.",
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
        spoken: "Validate, recalculate, reserve stock, create snapshotted order lines, create a local PaymentAttempt row, and commit your database transaction BEFORE calling the payment provider. Holding an open database transaction across a slow HTTP gateway call locks inventory rows and drains your connection pool.",
        visualType: "diagram",
        diagramKey: "checkout-txn"
      },
      {
        id: "m4-c4",
        tag: "Ch 6 · Retries & Post-Commit Timeouts",
        headline: "What If the User Double-Clicks or the Gateway Times Out?",
        spoken: "Two failures happen right around that transaction boundary. First, if the customer double-clicks Place Order, an Idempotency-Key header ensures the server returns the same Order and PaymentAttempt instead of double-reserving stock. Second, if your gateway API call times out AFTER your database committed, do not panic: the order stays safely in PENDING PAYMENT, stock remains held for its TTL, the buyer can retry with a new PaymentAttempt, and if they leave, the expiry sweeper releases stock.",
        visualType: "hazards",
        items: [
          { icon: "🖱️", title: "Double-Click Checkout", desc: "Idempotency-Key replays the existing Order (zero duplicate holds)." },
          { icon: "⏱️", title: "Gateway Timeout Post-Commit", desc: "Order stays PENDING_PAYMENT; safe to retry or resume session." },
          { icon: "🔄", title: "Failed Card Retry", desc: "Create PaymentAttempt #2 linked to the SAME Order & reservation." },
          { icon: "🧹", title: "Abandoned Checkout", desc: "Expiry sweeper releases reservation when TTL lapses." }
        ]
      },
      {
        id: "m4-c5",
        tag: "Ch 7 · Order Lifecycle",
        headline: "Model Explicit Order Lifecycles — Not `is_paid`",
        spoken: "An order is a long-lived business record—never reduce it to a vague boolean like is-paid. Map explicit states from pending payment to confirmed, processing, shipped, delivered, payment failed, or cancelled.",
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
        id: "m4-c6",
        tag: "Ch 7 · Separate State Dimensions",
        headline: "Keep Order, Payment, Fulfilment & Return States Independent",
        spoken: "Separate four independent state dimensions: Order status, Payment status, Fulfilment status, and Return status. A paid order can still be unfulfilled, a delivered order can enter a partial return, and a cancelled order may still have a refund pending.",
        visualType: "dimensions",
        dimensions: [
          { name: "Order Status", color: "#38bdf8", states: ["PENDING_PAYMENT", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] },
          { name: "Payment Status", color: "#34d399", states: ["PENDING", "AUTHORIZED", "CAPTURED", "FAILED", "PARTIALLY_REFUNDED", "REFUNDED"] },
          { name: "Fulfilment Status", color: "#fbbf24", states: ["UNFULFILLED", "PARTIALLY_FULFILLED", "FULFILLED"] },
          { name: "Return Status", color: "#f472b6", states: ["NONE", "REQUESTED", "APPROVED", "RECEIVED", "INSPECTED", "COMPLETED"] }
        ]
      },
      {
        id: "m4-c7",
        tag: "Ch 7 · Enforced Transitions & Audits",
        headline: "Reject Illegal Transitions & Log Full Status History",
        spoken: "Never allow arbitrary status updates from random endpoints or admin forms. Enforce allowed transitions inside a single domain service layer and append every transition to an immutable StatusHistory table recording previous state, new state, actor, timestamp, and reason.",
        visualType: "code",
        title: "Domain Transition Guard + Immutable Audit Row",
        code: `ALLOWED_TRANSITIONS = {
    "PENDING_PAYMENT": {"CONFIRMED", "PAYMENT_FAILED", "CANCELLED"},
    "CONFIRMED":       {"PROCESSING", "CANCELLED"},
    "PROCESSING":      {"SHIPPED", "CANCELLED"},
    "SHIPPED":         {"DELIVERED", "DELIVERY_FAILED"},
}
# Every valid transition appends an immutable StatusHistory audit row`
      },
      {
        id: "m4-c8",
        tag: "Ch 7 · Concurrent Transition Races",
        headline: "Guard State Changes Against Simultaneous Actors",
        spoken: "What if a customer clicks Cancel at the exact millisecond a warehouse worker clicks Mark Shipped? If both requests read PROCESSING in memory and write back blindly, you end up shipping a cancelled order! Always lock the order row with SELECT FOR UPDATE or use an optimistic conditional UPDATE checking the expected status and version number, asserting exactly one row was updated.",
        visualType: "code",
        title: "Optimistic Guarded Transition in PostgreSQL",
        code: `-- Atomic optimistic transition (assert rowcount == 1)
UPDATE orders_order
SET order_status = $new_status, version = version + 1
WHERE id = $order_id
  AND order_status = $expected_status
  AND version = $expected_version;
-- If rowcount == 0 → return 409 Conflict (state already changed!)`
      },
      {
        id: "m4-c9",
        tag: "Ch 7 · Order Line Quantities",
        headline: "Track Line-Level Quantities for Partial Flows",
        spoken: "On each OrderLine, track ordered, fulfilled, cancelled, returned, and refunded quantities with strict invariants—so split shipments, partial cancellations, and partial refunds always reconcile cleanly.",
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
          "External network calls can be slow or hang for 30+ seconds, holding inventory row locks and exhausting database connection pools.",
          "Payment providers reject HTTP requests initiated during an open PostgreSQL transaction.",
          "Django automatically rolls back any transaction that makes an outbound HTTP call."
        ],
        correct: 0,
        explanation: "Commit your reservation, order snapshot, and local PaymentAttempt first; call the gateway outside the DB transaction and reconcile via webhooks."
      },
      {
        question: "A customer clicks Cancel at the exact millisecond a warehouse worker marks the order SHIPPED. What prevents shipping a cancelled order?",
        options: [
          "Checking `if order.status == 'PROCESSING'` in Python before calling `order.save()`.",
          "Running the transition inside a transaction using `SELECT ... FOR UPDATE` or an atomic conditional `UPDATE ... WHERE order_status = expected AND version = v` and rejecting 0 updated rows with 409.",
          "Hiding the Cancel button in React after 60 seconds."
        ],
        correct: 1,
        explanation: "In-memory checks race under concurrent requests. Pessimistic row locking or optimistic versioned conditional updates ensure only one conflicting transition wins."
      },
      {
        question: "Your checkout transaction commits the Order and stock reservation, then the outbound HTTP call to create a gateway payment session times out. What is the right recovery?",
        options: [
          "Delete the order row immediately and ask the user to rebuild their cart.",
          "Keep the order in PENDING_PAYMENT with its bounded reservation TTL, allow retrying with a new PaymentAttempt or resuming via the idempotency key, and let the expiry sweeper release stock if abandoned.",
          "Automatically mark the order CONFIRMED since stock was already reserved."
        ],
        correct: 1,
        explanation: "Because the DB commit succeeded cleanly, the order and reservation are in a valid recoverable state—safe to retry payment or expire automatically."
      }
    ],
    notes: [
      "Define explicit guest-to-user cart merge rules (sum overlapping SKUs clamped to stock/max limits, drop discontinued items with notice, retire guest cart atomically).",
      "Guard every state transition against concurrent actors using `SELECT ... FOR UPDATE` or optimistic `WHERE order_status = $expected AND version = $v`.",
      "Always record an immutable StatusHistory table: previous_state, new_state, actor, timestamp, reason, related_event."
    ]
  },

  // =========================================================================
  // MODULE 5 — CHAPTER 8 (10 beats)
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
        spoken: "Payments are the most failure-prone ecommerce integration. Master the six stages: a Payment Intent opens a session, Authorization places a hold on funds, Capture collects them, Void cancels before capture, Refund returns collected money, and Settlement transfers net funds to your bank.",
        visualType: "pipeline",
        items: [
          { step: "1", label: "Intent", sub: "Provider Session" },
          { step: "2", label: "Authorize", sub: "Funds Held" },
          { step: "3", label: "Capture", sub: "Funds Collected" },
          { step: "4", label: "Void / Refund", sub: "Cancel or Return" },
          { step: "5", label: "Settlement", sub: "Net Bank Payout" }
        ]
      },
      {
        id: "m5-c2",
        tag: "Ch 8 · Auth vs Capture & Void vs Refund",
        headline: "Know When to Separate Capture — And Why Void ≠ Refund",
        spoken: "Immediate capture is simplest for fast-shipping retail and digital goods. Separate Authorize-then-Capture fits custom items or preorders where you want to charge only on dispatch—but beware, card authorizations usually expire after about seven days! Also distinguish Void from Refund: Void releases an uncaptured hold fast and usually without fee, whereas a Refund moves settled money back, takes days, and often forfeits the original processing fee.",
        visualType: "compare",
        pairs: [
          { left: "Auth + Delayed Capture", right: "Immediate Capture", note: "Auth holds expire (~7 days) — track expiry if shipping takes longer" },
          { left: "Void (Pre-Capture)", right: "Refund (Post-Capture)", note: "Void cancels hold quickly; Refund returns settled funds & often loses fee" }
        ]
      },
      {
        id: "m5-c3",
        tag: "Ch 8 · Recommended Data Model",
        headline: "One Order Can Have Many Attempts & Partial Refunds",
        spoken: "Never assume one order equals one gateway call. A buyer's first card may fail before a second card succeeds. Model four tables: Payment for the logical record, PaymentAttempt for each gateway try, PaymentEvent for incoming webhooks, and Refund for full or partial returns.",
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
        id: "m5-c4",
        tag: "Ch 8 · Golden Rule",
        headline: "Never Trust the Browser Redirect Alone",
        spoken: "A customer landing on slash payment slash success proves nothing—they could forge query parameters, or close their mobile browser right after paying before the redirect loads. Treat redirects purely as a UI hint; confirm payment only via signed webhook or server-to-server status lookup.",
        visualType: "hazards",
        items: [
          { icon: "🌐", title: "Browser Redirect", desc: "UX signal only — user can close tab or spoof URL." },
          { icon: "🔐", title: "Signed Webhook", desc: "Verify HMAC signature + amount + currency + order." },
          { icon: "🔍", title: "Server Status Lookup", desc: "Fallback verification when webhooks are delayed." },
          { icon: "⚡", title: "Async Follow-up", desc: "Trigger emails & fulfilment via outbox post-commit." }
        ]
      },
      {
        id: "m5-c5",
        tag: "Ch 8 · Webhook Chaos Sequence",
        headline: "Webhooks Arrive Duplicate, Delayed & Out of Order",
        spoken: "Design webhook handlers assuming every event can arrive five times, minutes late, or out of order. Verify the cryptographic signature using constant-time comparison, persist the provider event ID under a unique SQL constraint, and safely return two hundred OK on duplicates.",
        visualType: "diagram",
        diagramKey: "payment-webhook"
      },
      {
        id: "m5-c6",
        tag: "Ch 8 · Out-of-Order & Fast Ack Trap",
        headline: "Never Let a Stale Attempt Downgrade a Paid Order",
        spoken: "Here are two webhook traps that burn real teams. First, out-of-order events: suppose Attempt One fails, Attempt Two succeeds and captures the order, and ten seconds later the delayed failure webhook for Attempt One arrives. Always scope events to their specific PaymentAttempt and enforce monotonic transitions so a failed attempt never overwrites a CAPTURED order! Second, acknowledge webhooks fast: verify signature, persist the event, commit, and return two hundred OK immediately—never generate PDFs or send emails inside the webhook request or gateway timeouts will trigger retry storms.",
        visualType: "compare",
        pairs: [
          { left: "Blind `order.status = evt`", right: "Attempt-Scoped Monotonic Guard", note: "Stale Attempt #1 failure must never downgrade CAPTURED Order" },
          { left: "Slow Sync PDF + Email", right: "Persist + Outbox → Fast 200 OK", note: "Avoids 5–10s gateway timeouts & retry storms" }
        ]
      },
      {
        id: "m5-c7",
        tag: "Ch 8 · Database-Backed Idempotency",
        headline: "Enforce Uniqueness in SQL — Not Just In-Memory",
        spoken: "If payment succeeded arrives five times concurrently, your system must never dispatch five shipments or deduct stock five times. A PostgreSQL unique constraint on provider event ID inside an atomic transaction beats application-only check-then-insert logic under races.",
        visualType: "code",
        title: "Idempotent Webhook Transaction (Fast & Race-Safe)",
        code: `with transaction.atomic():
    event, created = PaymentEvent.objects.get_or_create(
        provider_event_id=payload["id"],  # UNIQUE in PostgreSQL
        defaults={"safe_meta": safe_meta},
    )
    if not created:
        return HttpResponse(status=200)   # Safe duplicate no-op

    verify_amount_currency_and_attempt(attempt, payload)
    confirm_payment_and_emit_outbox(attempt)  # Emails run async`
      },
      {
        id: "m5-c8",
        tag: "Ch 8 · 3-Way Payment Reconciliation",
        headline: "Match Ledger ↔ Gateway ↔ Bank Deposits Every Night",
        spoken: "Webhooks alone are never an accounting strategy. Run scheduled three-way reconciliation comparing your internal SQL payment ledger, the gateway's transaction report, and actual bank settlement deposits by provider reference. That catches four silent failures: missed webhooks where money was captured, manual refunds done inside the gateway dashboard, fee or FX drift, and unlogged chargebacks.",
        visualType: "diagram",
        diagramKey: "reconciliation-3way"
      },
      {
        id: "m5-c9",
        tag: "Ch 8 · PCI Security & Regional Gateways",
        headline: "Never Store Card Numbers & Verify Exact Provider Modes",
        spoken: "Never store raw card numbers or CVV on your servers—use hosted checkout or tokenized card fields to keep PCI scope minimal, scrub secrets from logs, and audit every refund. For regional gateways like Paymob, verify your exact integration mode—card, mobile wallet, kiosk, or hosted checkout—because callback payloads and HMAC field order vary by mode.",
        visualType: "pills",
        items: [
          "Zero Raw PAN / CVV", "Hosted / Tokenized Fields", "Constant-Time HMAC",
          "Secrets Out of Logs", "Audited Refund Permissions", "PCI DSS Scope",
          "Verify Exact Paymob / Provider Mode"
        ]
      },
      {
        id: "m5-c10",
        tag: "Ch 8 · Payment Verification Checklist",
        headline: "Verify Five Facts Before Marking Any Order Paid",
        spoken: "Before confirming an order from any webhook, verify all five facts: valid HMAC signature, unique unseen event ID, matching payment attempt reference, exact expected amount in minor units, and matching currency code.",
        visualType: "formula",
        lines: [
          { op: "1", label: "Signature", detail: "Constant-time HMAC check against raw request body" },
          { op: "2", label: "Idempotency", detail: "UNIQUE(provider_event_id) inside SQL transaction" },
          { op: "3", label: "Attempt & Order", detail: "Provider reference matches expected PaymentAttempt" },
          { op: "4", label: "Amount & Currency", detail: "Exact minor-unit amount & ISO currency match Order", highlight: true }
        ]
      }
    ],
    quiz: [
      {
        question: "A customer's first card attempt fails, they retry with a second card and pay successfully, and 20 seconds later the delayed `payment_failed` webhook for Attempt #1 arrives. What prevents corrupting the order?",
        options: [
          "Scoping webhooks to their specific `PaymentAttempt` and enforcing monotonic state guards so a failed attempt cannot downgrade an already CAPTURED order.",
          "Deleting failed `PaymentAttempt` rows immediately when a retry starts.",
          "Ignoring all `payment_failed` webhooks globally."
        ],
        correct: 0,
        explanation: "Webhooks arrive out of order across multiple attempts. Keeping all attempts and enforcing attempt-scoped monotonic transitions prevents stale failures from downgrading paid orders."
      },
      {
        question: "Why should a payment webhook handler avoid generating PDF invoices and sending emails synchronously before returning HTTP 200?",
        options: [
          "PDF libraries cannot run inside HTTP POST handlers.",
          "Slow downstream work causes the gateway's 5–10 second HTTP timeout to fire, triggering repeated webhook retries and load spikes.",
          "Gateways require webhook responses to contain the PDF invoice body."
        ],
        correct: 1,
        explanation: "Verify signature, persist the event and state change atomically with an outbox record, and return HTTP 200 fast; run emails and PDFs asynchronously in Celery."
      },
      {
        question: "What problem does nightly 3-way reconciliation (Internal SQL Ledger ↔ Gateway Report ↔ Bank Settlement) catch that webhooks alone cannot?",
        options: [
          "SQL syntax errors in checkout views.",
          "Missed webhooks, manual refunds issued in the gateway dashboard, fee/FX discrepancies, and silent chargebacks.",
          "Slow catalog page rendering on mobile devices."
        ],
        correct: 1,
        explanation: "Webhooks can be dropped, delayed, or bypassed by manual dashboard actions. 3-way reconciliation guarantees your accounting matches real money settled in the bank."
      }
    ],
    notes: [
      "Separate Auth + Capture is great for delayed dispatch, but authorizations typically expire in ~7 days; Void (pre-capture) ≠ Refund (post-capture).",
      "Always verify HMAC against the raw request body, scope events to `PaymentAttempt`, enforce monotonic transitions, and return HTTP 200 fast via Transactional Outbox.",
      "For regional gateways like Paymob, verify exact integration mode (card, wallet, kiosk, hosted checkout) and exact HMAC concatenation order."
    ]
  },

  // =========================================================================
  // MODULE 6 — CHAPTERS 9–12 (10 beats)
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
        spoken: "Shipping is its own domain covering delivery zones, free-shipping thresholds, scheduled slots, carrier selection, labels, and cash on delivery. Always calculate fees on the server from destination, weight, volumetric dimensions, speed, COD fees, and remote surcharges.",
        visualType: "pills",
        items: [
          "Delivery Zones", "Weight & Volumetric Size", "Free-Ship Threshold",
          "Same-Day / Scheduled", "COD Fee", "Remote Surcharge",
          "Carrier Labels", "Server-Calculated Only"
        ]
      },
      {
        id: "m6-c2",
        tag: "Ch 9 · Split Fulfilment & Carrier Webhooks",
        headline: "One Order → Many Shipments, Derived Fulfilment Status",
        spoken: "One order can split into multiple shipments across warehouses or carriers, each with its own ShipmentItems, tracking number, and delivery lifecycle. When Package One ships two of three units, the order becomes PARTIALLY FULFILLED; only when every item ships does it reach FULFILLED. Handle carrier webhooks as defensively as payment webhooks: authenticate, deduplicate, and isolate lost-in-transit exceptions per shipment.",
        visualType: "compare",
        pairs: [
          { left: "1 Order (3 units)", right: "Shipment #1 (2) + Shipment #2 (1)", note: "Aggregate fulfilment_status derives from sum of ShipmentItems" },
          { left: "Raw Carrier Event", right: "Defensive Webhook Handler", note: "Verify, deduplicate, tolerate out-of-order scans & map state" }
        ]
      },
      {
        id: "m6-c3",
        tag: "Ch 10 · RMA & Inspection Flow",
        headline: "Inspect Returned Goods Before Restocking",
        spoken: "Returns follow a controlled workflow: customer request, eligibility window check, approval, carrier pickup, warehouse receipt, and physical inspection. Never automatically restock returned items on request—only sellable items return to available stock, while damaged or incomplete items move to quarantine.",
        visualType: "diagram",
        diagramKey: "rma-flow"
      },
      {
        id: "m6-c4",
        tag: "Ch 10 · Return & Refund Edge Cases",
        headline: "Clarify Partial Returns, Coupons & COD Refunds Upfront",
        spoken: "Before coding returns, lock down four tricky business policies: partial quantities on discounted lines, who pays return shipping, whether original shipping is refundable, and how Cash-on-Delivery orders get refunded when there is no card on file.",
        visualType: "hazards",
        items: [
          { icon: "📦", title: "Partial Line Returns", desc: "Returning 1 of 3 units on a discounted order line." },
          { icon: "🎟️", title: "Coupon Clawback Policy", desc: "Order drops below minimum spend after partial return." },
          { icon: "💵", title: "COD Refund Payouts", desc: "Store wallet, bank IBAN, or mobile wallet payout workflow." },
          { icon: "🚚", title: "Shipping Refundability", desc: "Clarify original & return shipping cost ownership." }
        ]
      },
      {
        id: "m6-c5",
        tag: "Ch 10 · Worked Partial Return & COD Math",
        headline: "How Prorated Coupon Refunds & COD Payouts Work",
        spoken: "Let's solve the two hardest return calculations. Suppose a customer buys a sixty-dollar jacket and a forty-dollar shirt with a twenty-dollar coupon, paying eighty dollars total. Because you prorated the coupon at checkout—twelve dollars off the jacket and eight off the shirt—returning only the jacket refunds forty-eight dollars, never sixty! And for Cash-on-Delivery refunds, model an explicit RefundPayout record with approval and transfer state so support staff never double-pay a customer's bank account.",
        visualType: "table",
        headers: ["Line Item", "Sticker", "Prorated Promo", "Refundable Net"],
        rows: [
          ["Jacket (Returned)", "$60.00", "-$12.00 (60%)", "$48.00 refunded"],
          ["Shirt (Kept)", "$40.00", "-$8.00 (40%)", "$32.00 retained"],
          ["COD Payout Flow", "No card token", "Wallet / Bank IBAN", "Tracked payout state (zero double-pay)"]
        ]
      },
      {
        id: "m6-c6",
        tag: "Ch 11 · Customers & Authorization",
        headline: "Accounts, Guest Checkout & Strict Object Ownership",
        spoken: "Support registration, password resets, saved addresses, wishlists, guest checkout, and account anonymization. Enforce object-level authorization in every backend query—never rely on the frontend to stop one customer from reading or cancelling another customer's order.",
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
        id: "m6-c7",
        tag: "Ch 11 · Address Modelling",
        headline: "Snapshot Order Addresses So History Never Mutates",
        spoken: "When a customer edits their saved address after moving apartments, old orders must never silently change. Snapshot the shipping and billing address fields directly onto the order or preserve immutable address versions for carrier disputes and invoices.",
        visualType: "snapshot",
        leftTitle: "Saved Address Book (Edited)",
        leftItems: ["Street: 99 New Nile Ave, Cairo", "Updated: Today"],
        rightTitle: "Historical Order #1042 (Snapshot)",
        rightItems: ["Shipped To: 12 Old Tahrir St, Cairo", "Preserved immutably for carrier & audit proof"]
      },
      {
        id: "m6-c8",
        tag: "Ch 12 · Search & Discovery",
        headline: "A Search Engine Is a Derived Read Model",
        spoken: "PostgreSQL handles small catalogs fine. At scale, Elasticsearch or OpenSearch powers full-text search, faceted counts, synonyms, and typo tolerance. Remember: the search index is a derived read model, never truth—plan for background reindexing, outbox sync, and eventual consistency.",
        visualType: "compare",
        pairs: [
          { left: "PostgreSQL / SQL", right: "Authoritative Source of Truth", note: "Owns canonical catalog, pricing & stock" },
          { left: "OpenSearch / Elastic", right: "Derived Read Model", note: "Facets, synonyms, typos — rebuildable via reindex" }
        ]
      },
      {
        id: "m6-c9",
        tag: "Ch 12 · Pagination Strategy",
        headline: "Why OFFSET Breaks & How Keyset Pagination Works",
        spoken: "OFFSET ten thousand forces the database to scan and discard ten thousand rows, AND if a new product is inserted while a shopper scrolls, items duplicate or vanish across pages. Keyset or cursor pagination jumps straight into the B-tree index using the last seen sort values—always including a unique tie-breaker like ID so items with identical timestamps or prices are never skipped.",
        visualType: "code",
        title: "Keyset / Cursor Pagination With Deterministic Tie-Breaker",
        code: `-- BAD: scans & discards 10,000 rows; drifts on concurrent inserts
SELECT * FROM catalog_product ORDER BY created_at DESC OFFSET 10000 LIMIT 20;

-- GOOD: O(log N) index seek on (created_at DESC, id DESC)
SELECT * FROM catalog_product
WHERE (created_at, id) < ($cursor_ts, $cursor_id)
ORDER BY created_at DESC, id DESC
LIMIT 20;`
      },
      {
        id: "m6-c10",
        tag: "Ch 9–12 · Post-Checkout Integrity",
        headline: "Freeze History, Inspect Goods & Scope Every Read",
        spoken: "Post-checkout engineering comes down to three habits: freeze addresses and prorated discounts on the order, gate every inventory restock behind physical warehouse inspection, and scope every customer API query by owner.",
        visualType: "pills",
        items: [
          "Server Shipping Rules", "1 Order → N Shipments", "Inspect Before Restock",
          "Prorated Coupon Refunds", "Audited COD Payouts", "Immutable Address Snapshots",
          "Object-Level Auth", "Keyset Cursor Pagination"
        ]
      }
    ],
    quiz: [
      {
        question: "A customer buys a $60 jacket and $40 shirt with a $20 order-level coupon (paying $80 total). They return only the $60 jacket. Using standard prorated discount allocation, how much should be refunded?",
        options: [
          "$60.00, because the jacket's catalog unit price is $60.",
          "$48.00, because 60% of the $20 coupon ($12) was allocated to the jacket at purchase time.",
          "$40.00, because the full $20 coupon is always subtracted from the first returned item."
        ],
        correct: 1,
        explanation: "Prorating order discounts onto each OrderLine at purchase time ensures partial returns refund the exact net amount paid ($60 − $12 = $48) without allowing free-item coupon exploits."
      },
      {
        question: "Why does keyset pagination use `WHERE (created_at, id) < ($cursor_ts, $cursor_id)` instead of `WHERE created_at < $cursor_ts` alone?",
        options: [
          "PostgreSQL cannot index `created_at` without an `id` column.",
          "Without a unique tie-breaker like `id`, products sharing the exact same `created_at` timestamp at a page boundary can be silently skipped.",
          "It allows jumping directly to page 500 without a cursor."
        ],
        correct: 1,
        explanation: "A composite tuple with a unique tie-breaker (`id`) establishes a strict total ordering so boundary items with equal timestamps or prices are never skipped or duplicated."
      },
      {
        question: "When should a returned item be added back into `available` inventory?",
        options: [
          "Immediately when the customer submits the RMA request so other buyers can purchase it faster.",
          "Only after the warehouse receives, physically inspects the item, and confirms it is sellable.",
          "Automatically as soon as the carrier marks the return parcel picked up."
        ],
        correct: 1,
        explanation: "Returned goods may arrive damaged, worn, or missing parts. Always gate restocking behind warehouse QC inspection and route damaged stock to quarantine."
      }
    ],
    notes: [
      "Prorate order-level coupons across OrderLines at checkout so partial returns refund the exact net amount paid.",
      "Model COD refunds with an audited `RefundPayout` workflow (wallet credit or bank transfer) to prevent double payouts.",
      "Keyset pagination requires a deterministic unique tie-breaker `(sort_col, id)` matching a composite index."
    ]
  },

  // =========================================================================
  // MODULE 7 — CHAPTERS 13–14 (10 beats)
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
        spoken: "Start with a modular monolith—separate Django apps with clean boundaries and zero circular imports. Keep business logic out of views, serializers, signals, and model save methods by layering API, Application Services, Domain rules, and Infrastructure.",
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
        spoken: "Only extract a microservice for measurable reasons: independent scaling, separate deployment ownership, distinct PCI security isolation, or team boundaries. Microservices replace simple SQL transactions with network failures, sagas, and distributed debugging overhead.",
        visualType: "compare",
        pairs: [
          { left: "Premature Microservices", right: "Modular Monolith First", note: "Keeps checkout + inventory + outbox in one ACID database" },
          { left: "Valid Split Trigger", right: "Measurable Boundary Need", note: "Independent scale, PCI vault isolation, or dedicated team" }
        ]
      },
      {
        id: "m7-c3",
        tag: "Ch 13 · Sync vs Async Work",
        headline: "Design Every Celery Task as At-Least-Once & Idempotent",
        spoken: "Keep bounded customer answers synchronous, and offload emails, PDF invoices, carrier polling, search indexing, expiry sweeps, and reconciliation to Celery. Design every background task as idempotent with explicit timeouts, exponential backoff with jitter, and dead-letter recovery.",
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
        spoken: "Watch out for the dual-write bug: if your process crashes between committing an order in PostgreSQL and publishing a Celery task to Redis, the order exists forever with no fulfilment event. A Transactional Outbox writes the order and an OutboxEvent row atomically in the exact same SQL transaction.",
        visualType: "diagram",
        diagramKey: "outbox-seq"
      },
      {
        id: "m7-c5",
        tag: "Ch 13 · Outbox Relay Mechanics",
        headline: "How `SKIP LOCKED` Scales Relays — And At-Least-Once Delivery",
        spoken: "Django's transaction on-commit still has a crash window between SQL commit and broker delivery. Writing an OutboxEvent row closes that gap. When multiple relay workers poll pending rows, SELECT FOR UPDATE SKIP LOCKED lets each worker grab a disjoint batch with zero blocking. Crucially, an outbox guarantees At-Least-Once delivery, not Exactly-Once: if a relay publishes to Celery and crashes before marking the row DELIVERED, it will republish—so consumers MUST be idempotent.",
        visualType: "code",
        title: "Outbox Write + Concurrent SKIP LOCKED Relay",
        code: `-- 1. In checkout TXN: INSERT Order + OutboxEvent (PENDING) atomically
-- 2. Relay workers claim disjoint batches without waiting on each other:
SELECT id, event_type, payload
FROM outbox_event
WHERE status = 'PENDING'
ORDER BY created_at ASC
FOR UPDATE SKIP LOCKED
LIMIT 50;
-- Publish to broker → UPDATE status = 'DELIVERED' (consumers stay idempotent!)`
      },
      {
        id: "m7-c6",
        tag: "Ch 13 · Caching & Stampede Protection",
        headline: "Cache Read Models — Prevent Stampedes, Never Cache Truth",
        spoken: "Cache category trees, product read models, menus, and shipping zones with jittered TTLs. During a traffic spike, if a hot product key expires, thousands of requests can stampede PostgreSQL simultaneously—prevent that with request coalescing or serving slightly stale data while one worker refreshes. And never treat caches as authoritative for stock, coupon caps, or payment status.",
        visualType: "compare",
        pairs: [
          { left: "Safe Read Models", right: "Jittered TTL + Singleflight", note: "Prevents thundering-herd DB stampede when hot product expires" },
          { left: "Authoritative Truth", right: "PostgreSQL Transactions", note: "Stock, payment status, coupon caps & cart totals never trust cache" }
        ]
      },
      {
        id: "m7-c7",
        tag: "Ch 14 · Database Constraints",
        headline: "Constraints Are Your Last Line of Business Protection",
        spoken: "Application validation produces friendly error messages, while database constraints protect invariants against concurrency races, scripts, and alternate code paths: unique SKUs, unique order numbers, unique idempotency and webhook keys, and positive-quantity checks.",
        visualType: "pills",
        items: [
          "UNIQUE(sku)", "UNIQUE(order_number)", "UNIQUE(provider_event_id)",
          "UNIQUE(idempotency_key)", "UNIQUE(sku_id, warehouse_id)",
          "CHECK(qty > 0)", "CHECK(amount >= 0)", "Valid Foreign Keys"
        ]
      },
      {
        id: "m7-c8",
        tag: "Ch 14 · PostgreSQL Isolation Levels",
        headline: "READ COMMITTED vs REPEATABLE READ & Retries",
        spoken: "Understand how PostgreSQL transaction isolation actually behaves. Under the default READ COMMITTED level, two concurrent transactions can read the same row and overwrite each other unless you use SELECT FOR UPDATE or an atomic conditional UPDATE. Under REPEATABLE READ snapshot isolation, PostgreSQL detects concurrent write conflicts and aborts the second transaction with SQL state four-zero-zero-zero-one—meaning your application must catch serialization failures and retry safely.",
        visualType: "table",
        headers: ["Isolation Level", "Behavior Under Concurrent Writes", "When to Use"],
        rows: [
          ["READ COMMITTED (Default)", "Allows lost updates without explicit locks", "Default + SELECT FOR UPDATE / atomic UPDATE"],
          ["REPEATABLE READ", "Snapshot view; throws 40001 on write conflict", "Financial reports or multi-row updates + retry loop"],
          ["SERIALIZABLE", "Detects cross-row write skew; highest abort rate", "Rare; strict multi-table invariants + retries"]
        ]
      },
      {
        id: "m7-c9",
        tag: "Ch 14 · Indexing Hot Queries",
        headline: "Column Order Matters — Use Partial Indexes for Queues",
        spoken: "Index for actual query plans, remembering every index slows down writes. Column order in composite indexes is critical: putting customer ID before created at descending lets PostgreSQL serve a shopper's newest orders with zero extra sorting. For job queues like reservation expiry or outbox relays, a partial index on WHERE status equals ACTIVE keeps the index tiny even when millions of historical rows exist.",
        visualType: "code",
        title: "High-Leverage Composite & Partial Indexes",
        code: `-- Order history sorted newest-first without a sort step:
CREATE INDEX idx_orders_cust_recent
  ON orders_order (customer_id, created_at DESC);

-- Tiny partial index for fast Celery expiry sweeps:
CREATE INDEX idx_res_active_exp
  ON inventory_reservation (expires_at)
  WHERE status = 'ACTIVE';`
      },
      {
        id: "m7-c10",
        tag: "Ch 14 · Avoid Classic Data Mistakes",
        headline: "Five Schema Decisions You Never Want to Undo Later",
        spoken: "Avoid the five database mistakes that become painful migrations later: never hard-delete catalog products, never store money as floats, never collapse multi-warehouse stock into one integer, never overwrite PaymentAttempt rows on retry, and never mutate historical order snapshots.",
        visualType: "hazards",
        items: [
          { icon: "🗑️", title: "Hard-Deleting Products", desc: "Breaks historical OrderLine joins & audit reports." },
          { icon: "🧮", title: "Binary Floats for Money", desc: "Causes silent penny drift across tax & settlements." },
          { icon: "🔄", title: "Overwriting PaymentAttempts", desc: "Destroys audit trail of failed cards & duplicate charges." },
          { icon: "📦", title: "Single Global Stock Column", desc: "Blocks multi-warehouse routing & split shipments." }
        ]
      }
    ],
    quiz: [
      {
        question: "Why do Transactional Outbox relays use `SELECT ... FOR UPDATE SKIP LOCKED`, and what delivery guarantee does the outbox provide?",
        options: [
          "`SKIP LOCKED` lets multiple relay workers claim disjoint pending rows without blocking each other; the outbox provides At-Least-Once delivery, so consumers must be idempotent.",
          "`SKIP LOCKED` deletes duplicate rows automatically and guarantees Exactly-Once execution without consumer idempotency.",
          "`SKIP LOCKED` bypasses database transactions so Celery tasks run faster."
        ],
        correct: 0,
        explanation: "With `SKIP LOCKED`, workers process parallel batches cleanly. Because a relay can crash after publishing to Celery and before updating status to DELIVERED, consumers must tolerate duplicate delivery."
      },
      {
        question: "Under PostgreSQL's `REPEATABLE READ` isolation level, what happens when two concurrent transactions try to update the same row?",
        options: [
          "Both silently succeed and the last writer wins.",
          "The second transaction aborts with a serialization error (`40001`), so the application must handle retries cleanly.",
          "PostgreSQL automatically converts the database to single-threaded mode."
        ],
        correct: 1,
        explanation: "PostgreSQL's `REPEATABLE READ` prevents lost updates by throwing `could not serialize access due to concurrent update` (SQLSTATE 40001), requiring bounded retry logic in application code."
      },
      {
        question: "Why is a partial index (`CREATE INDEX ... ON inventory_reservation (expires_at) WHERE status = 'ACTIVE'`) ideal for a reservation expiry sweeper?",
        options: [
          "It indexes only the tiny fraction of currently active reservations instead of millions of historical completed/expired rows, keeping sweeps fast and write overhead low.",
          "Partial indexes automatically delete expired rows every minute.",
          "PostgreSQL forbids indexing `expires_at` on full tables."
        ],
        correct: 0,
        explanation: "Most reservation rows are historical (`COMMITTED` or `EXPIRED`). A partial index stays small in memory and speeds up the periodic sweeper query."
      }
    ],
    notes: [
      "Transactional Outbox guarantees At-Least-Once delivery (not Exactly-Once): combine `FOR UPDATE SKIP LOCKED` relays with idempotent Celery consumers.",
      "Prevent cache stampedes on hot product pages using jittered TTLs and request coalescing / singleflight refreshes.",
      "Use partial indexes (`WHERE status = 'ACTIVE'` or `WHERE status = 'PENDING'`) for high-churn operational queues like reservations and outbox relays."
    ]
  },

  // =========================================================================
  // MODULE 8 — CHAPTERS 15–16 (9 beats)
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
        spoken: "Design APIs around explicit business operations—checkout quote, order placement, cancel, refund, shipments, returns, and provider webhooks—rather than generic PATCH endpoints that let clients overwrite internal status or price fields.",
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
        tag: "Ch 15 · Quote vs Order Drift Detection",
        headline: "Detect Price Drift With `expected_total` — Return 409",
        spoken: "A checkout quote is a non-binding preview, so prices or shipping fees can change before the buyer submits. Have the client pass the quoted expected total or quote hash into POST slash orders. The server recalculates authoritatively from live tables, compares against expected total, and if they differ, returns HTTP four-zero-nine Conflict with the fresh breakdown so the customer explicitly approves the new price.",
        visualType: "compare",
        pairs: [
          { left: "POST /checkout/quote", right: "Non-binding Preview", note: "Returns calculated total + quote_hash without locking stock" },
          { left: "POST /orders + expected_total", right: "Authoritative Revalidation", note: "If live total ≠ expected_total → 409 Conflict with fresh breakdown" }
        ]
      },
      {
        id: "m8-c3",
        tag: "Ch 15 · HTTP Idempotency-Key Mechanics",
        headline: "How to Implement Retry-Safe `Idempotency-Key` Middleware",
        spoken: "How do HTTP Idempotency Keys actually work under the hood? Store a table with a unique constraint on user ID plus key, alongside a SHA-256 hash of the request payload, a status, and the cached response. A brand-new key inserts as IN PROGRESS and runs checkout. A retry with the same hash after completion replays the stored two-zero-one response. A simultaneous double-click while IN PROGRESS gets four-zero-nine Conflict, and reusing the same key with a different cart payload fails fast with four-twenty-two.",
        visualType: "diagram",
        diagramKey: "idempotency-flow"
      },
      {
        id: "m8-c4",
        tag: "Ch 15 · API Engineering Checklist",
        headline: "Kill N+1 Queries, Validate Strictly & Version Cleanly",
        spoken: "Validate types, quantities, and currencies strictly, keep error schemas consistent, paginate every list, eliminate N-plus-one queries with select-related and prefetch-related, rate-limit expensive routes, and never leak provider secrets or raw stack traces.",
        visualType: "pills",
        items: [
          "Strict Validation", "Object Ownership", "Consistent Errors", "Keyset Pagination",
          "select_related / prefetch_related", "Idempotency Keys", "Rate Limits", "Zero Secret Leaks"
        ]
      },
      {
        id: "m8-c5",
        tag: "Ch 16 · Core Security Controls",
        headline: "Security Failures Directly Cost Money",
        spoken: "Ecommerce handles accounts, addresses, and financial flows. Enforce authentication plus object-level checks against IDOR, strong password hashing, HTTPS, CSRF and strict CORS, parameterized SQL, secrets rotation, and regularly tested backup restores.",
        visualType: "pills",
        items: [
          "Auth + IDOR / BOLA Checks", "Strong Password Hash", "HTTPS & Secure Cookies",
          "CSRF & Strict CORS", "Parameterized SQL", "Secrets Rotation",
          "Least-Privilege DB User", "Tested Backup Restores"
        ]
      },
      {
        id: "m8-c6",
        tag: "Ch 16 · Common Ecommerce Abuse",
        headline: "Defend Against Real Financial & Bot Attacks",
        spoken: "Expect automated abuse in production: coupon brute-forcing, credential stuffing, stolen-card testing, inventory hoarding, price tampering, refund fraud, scraping, and sequential ID enumeration.",
        visualType: "hazards",
        items: [
          { icon: "🔓", title: "IDOR & Enumeration", desc: "Guessing `/orders/1042` belonging to another customer." },
          { icon: "🎟️", title: "Coupon Brute Force", desc: "Bots hammering promo codes without rate limits." },
          { icon: "📦", title: "Inventory Hoarding", desc: "Bots locking up limited SKUs via unpaid reservations." },
          { icon: "💳", title: "Card Testing & Tampering", desc: "Stolen-card probes & altered client price payloads." }
        ]
      },
      {
        id: "m8-c7",
        tag: "Ch 16 · Concrete Bot Defenses",
        headline: "Stopping Inventory Hoarding & Card-Testing Bots",
        spoken: "Two attacks need specific backend mechanics. To stop inventory hoarding during hyped launches, reserve stock at final checkout submission—never on Add to Cart—cap active unpaid reservations per user and IP, and shrink reservation TTL to five minutes under high load. To stop card testing, enforce strict velocity limits on failed payment attempts per IP and account, trigger 3DS step-up challenges on repeated declines, and return generic decline messages instead of leaking bank reason codes.",
        visualType: "table",
        headers: ["Abuse Pattern", "Concrete Backend Mitigation"],
        rows: [
          ["Inventory Hoarding", "Reserve at checkout only · Cap active holds/user · Short 5m flash TTL"],
          ["Card Testing Bots", "Velocity limit failed attempts · Require 3DS step-up · Generic errors"],
          ["Coupon Brute-Force", "Per-IP & per-account rate limit + high-entropy non-guessable codes"]
        ]
      },
      {
        id: "m8-c8",
        tag: "Ch 16 · Protect Staff Operations",
        headline: "Admin Endpoints Carry Higher Blast Radius Than Customer APIs",
        spoken: "Restrict who can edit prices, adjust stock, issue refunds, cancel orders, export customer PII, or modify payment settings. Require MFA for staff accounts and record an immutable audit trail of who performed each privileged action and why.",
        visualType: "table",
        headers: ["Privileged Action", "Required Controls"],
        rows: [
          ["Issue Refund / Price Change", "RBAC role + MFA + Immutable Audit Log"],
          ["Manual Stock Adjustment", "Mandatory reason code + StockMovement actor"],
          ["Customer Data Export / Gateway Config", "Strict least-privilege + approval & alert"]
        ]
      },
      {
        id: "m8-c9",
        tag: "Ch 16 · Defense in Depth",
        headline: "Use Layered Controls — Never Rely on CAPTCHA Alone",
        spoken: "A CAPTCHA alone will never protect a weak backend. Layer edge rate limiting, strict API ownership and RBAC, server-side pricing, database uniqueness constraints, and immutable audit logs together.",
        visualType: "layers",
        layers: [
          { name: "Edge Layer", desc: "TLS, WAF, bot detection & IP/account rate limits", color: "#38bdf8" },
          { name: "API & Auth Layer", desc: "Object-level ownership, RBAC, CSRF/CORS, idempotency keys", color: "#fbbf24" },
          { name: "Domain & DB Layer", desc: "Server-side pricing, reservation caps, UNIQUE constraints, audit logs", color: "#34d399" }
        ]
      }
    ],
    quiz: [
      {
        question: "A client sends `POST /api/orders/` with `Idempotency-Key: abc-123` and a cart total of $50. Later, a bug reuses `Idempotency-Key: abc-123` with a DIFFERENT cart totaling $120. What should the server do?",
        options: [
          "Silently return the cached $50 order without checking the payload.",
          "Reject the request with HTTP 422 (or 409) because the stored payload hash for `abc-123` does not match the new request body.",
          "Overwrite the old order with the new $120 cart."
        ],
        correct: 1,
        explanation: "Storing a SHA-256 hash of the request payload alongside the idempotency key catches client key-reuse bugs instead of silently returning the wrong order."
      },
      {
        question: "How does `POST /api/orders/` know that a product's price changed after the customer viewed `POST /api/checkout/quote/`?",
        options: [
          "The client sends the quoted `expected_total` (or `quote_hash`); the server recalculates from live DB tables and returns 409 Conflict with the updated breakdown if they differ.",
          "The server trusts the client's quote total for 24 hours without rechecking the catalog.",
          "The server silently charges the higher live price without informing the customer."
        ],
        correct: 0,
        explanation: "Revalidating authoritatively and comparing against `expected_total` protects both merchant revenue and customer trust when prices drift."
      },
      {
        question: "Bots are locking up all 50 units of a limited sneaker drop without paying. Which combination of backend controls stops this inventory hoarding?",
        options: [
          "Increasing reservation TTL from 10 minutes to 2 hours.",
          "Reserving stock only at checkout submission (not Add to Cart), capping active unpaid reservations per account/IP, and shortening flash-sale TTLs.",
          "Disabling stock reservations completely and allowing unlimited overselling."
        ],
        correct: 1,
        explanation: "Never hold inventory on Add to Cart; cap concurrent unpaid holds per actor and tighten TTLs during high-demand drops."
      }
    ],
    notes: [
      "Full Idempotency-Key table: `UNIQUE(user_id, key)`, `request_hash`, `status` (`IN_PROGRESS`/`COMPLETED`), `response_status`, `response_body`, and expiry cleanup.",
      "Send `expected_total` / `quote_hash` on `POST /orders/` so server-side revalidation returns `409 Conflict` on price or stock drift instead of silently overcharging.",
      "Defend against hoarding (checkout-only holds, per-user caps, shorter flash TTL) and card testing (decline velocity limits, 3DS step-up, generic errors)."
    ]
  },

  // =========================================================================
  // MODULE 9 — CHAPTERS 17–21 (10 beats)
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
        spoken: "Explicitly test racing for the final unit or last coupon, double-clicked orders, duplicate webhooks, payment confirming after reservation expiry, and Celery tasks running twice. Run transaction tests on real PostgreSQL or SQL Server—SQLite hides real row-level locking and deadlock behavior.",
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
        tag: "Ch 17 · Deterministic Concurrency Test",
        headline: "Use `TransactionTestCase` + `Barrier(2)` Against Real Postgres",
        spoken: "Many Django developers write a multithreaded test inside standard TestCase and wonder why it hangs or fails: Django's TestCase wraps each test in one uncommitted transaction that other threads cannot see! Use TransactionTestCase instead, launch two threads synchronized on a threading Barrier so both call place order at the exact same microsecond, and assert one succeeds, one fails cleanly, and available stock equals zero.",
        visualType: "code",
        title: "Real PostgreSQL Last-Unit Race Test (Django + pytest)",
        code: `class LastUnitRaceTest(TransactionTestCase):  # Commits visible across threads
    def test_two_buyers_one_unit(self):
        barrier, results = threading.Barrier(2), []
        def attempt(user):
            barrier.wait()  # Release both threads at exact same instant
            try: results.append(place_order(user, sku_id, qty=1))
            except OutOfStockError: results.append("CONFLICT")
            finally: connection.close()
        # Run threads → assert 1 Order, 1 "CONFLICT", available == 0`
      },
      {
        id: "m9-c4",
        tag: "Ch 18 · Metrics & Correlation IDs",
        headline: "Trace Every Purchase Across API, DB, Worker & Gateway",
        spoken: "Monitor business metrics—orders, conversion, payment success, refunds, and stockouts—alongside technical metrics like lock waits, pool usage, queue age, and webhook latency. Correlate structured JSON logs with request, order, payment attempt, provider reference, and shipment IDs—never logging card data or secrets.",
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
        id: "m9-c5",
        tag: "Ch 18 · Alerts & Runbooks",
        headline: "Alert on Real Business Symptoms With Clear Ownership",
        spoken: "Alert on symptoms that actually hurt customers: payment success dropping, orders stuck pending payment, paid orders not entering fulfilment, reservations not expiring, growing queue age, negative stock, or settlement drift—each backed by an owner and step-by-step recovery runbook.",
        visualType: "pills",
        items: [
          "Payment Success Drop", "Stuck Pending Payment", "Paid Not Fulfilled",
          "Reservations Not Expiring", "Queue Age Spike", "Webhook Failures",
          "Negative Inventory", "Settlement Mismatch"
        ]
      },
      {
        id: "m9-c6",
        tag: "Ch 19 · Performance Optimization",
        headline: "Measure First — Fix SQL & N+1 Before Scaling Hardware",
        spoken: "Traffic spikes sharply on paydays, campaigns, and seasonal sales. Measure RPS, p95 and p99 latency, query counts, and pool saturation first. Fix slow SQL using EXPLAIN ANALYZE, eliminate N-plus-one queries, use keyset pagination, cache safe reads, and offload slow work to Celery.",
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
        id: "m9-c7",
        tag: "Ch 19 · Flash-Sale Hot-Row Contention",
        headline: "Survive 5,000 RPS on One Hot SKU Without Collapsing DB",
        spoken: "Even with perfect SELECT FOR UPDATE, five thousand buyers hitting ONE hot sneaker SKU creates a massive row-lock queue that exhausts database connections and stalls unrelated endpoints. Never blindly add more app workers! Protect PostgreSQL with PgBouncer connection pooling, tight lock and statement timeouts, a virtual checkout queue, and an optional Redis atomic counter as a fast pre-gate to reject sold-out traffic early—while PostgreSQL remains the final source of truth.",
        visualType: "compare",
        pairs: [
          { left: "Adding 50 App Workers", right: "PgBouncer + Lock Timeout + Queue", note: "Extra workers on a hot SKU row multiply connection & lock pile-ups" },
          { left: "All 5k RPS Hit SQL Lock", right: "Redis Fast Pre-Gate + SQL Truth", note: "Rejects obvious sold-out bursts fast; SQL still enforces exact truth" }
        ]
      },
      {
        id: "m9-c8",
        tag: "Ch 20 · Admin Ops & Safe Stuck-Order Recovery",
        headline: "Build Role-Scoped Ops Tools — Never Raw SQL Production Edits",
        spoken: "Operations is part of the product. Build role-specific tools for warehouse, support, finance, and merchandising. For stuck orders sitting in PENDING PAYMENT, give ops a safe Sync With Gateway action that queries the provider server-to-server and runs the exact same idempotent confirmation or reservation-release domain service—never hand-editing status rows directly in SQL.",
        visualType: "pills",
        items: [
          "Warehouse Ops", "Customer Support", "Finance & Refunds",
          "Sync-With-Gateway Tool", "Audited Partial Refunds", "Role-Scoped RBAC",
          "Zero Raw SQL Edits"
        ]
      },
      {
        id: "m9-c9",
        tag: "Ch 21 · Analytics & Reporting",
        headline: "Define Every Metric Explicitly & Protect Primary SQL",
        spoken: "Operational transactions and heavy analytics behave very differently. State exact metric definitions—whether sales means ordered, paid, shipped, or settled—and run heavy BI reports against read replicas, materialized views, or an analytics warehouse instead of your primary checkout database.",
        visualType: "compare",
        pairs: [
          { left: "Ambiguous 'Sales'", right: "Ordered vs Paid vs Shipped vs Settled", note: "Every report must state its exact financial definition" },
          { left: "Heavy BI on Primary DB", right: "Read Replicas / Materialized Views", note: "Keeps live checkout fast while serving analytics" }
        ]
      },
      {
        id: "m9-c10",
        tag: "Ch 17–21 · Production Readiness Triad",
        headline: "Test Under Contention, Observe Business Health, Recover Safely",
        spoken: "Before launching any campaign, make sure all three pillars stand together: real-PostgreSQL concurrency tests pass, business-symptom alerts have runbooks, and operations can safely recover stuck orders without touching raw SQL.",
        visualType: "layers",
        layers: [
          { name: "Confidence (Testing)", desc: "Real PostgreSQL TransactionTestCase + duplicate webhook & crash tests", color: "#34d399" },
          { name: "Visibility (Observability)", desc: "Correlated order/attempt/provider logs + business-symptom alerts", color: "#38bdf8" },
          { name: "Resilience (Scaling & Ops)", desc: "PgBouncer, lock_timeout, read replicas & safe Sync-With-Gateway ops tools", color: "#fbbf24" }
        ]
      }
    ],
    quiz: [
      {
        question: "Why does a multithreaded Django inventory race test need `TransactionTestCase` instead of the default `TestCase`?",
        options: [
          "Default `TestCase` wraps the test inside a single uncommitted transaction, so worker threads cannot see the test fixtures or contend on committed rows.",
          "Default `TestCase` does not support importing Python's `threading` module.",
          "`TransactionTestCase` disables PostgreSQL row locking so tests finish faster."
        ],
        correct: 0,
        explanation: "Because `TestCase` isolates everything inside one outer transaction, concurrent threads on separate DB connections cannot observe the seeded SKU rows. `TransactionTestCase` commits real transactions against PostgreSQL."
      },
      {
        question: "During a flash sale on a single limited SKU, PostgreSQL lock waits and connection usage hit 100%. What is the WORST knee-jerk reaction?",
        options: [
          "Adding checkout rate-limiting, `lock_timeout`, and a virtual waiting queue.",
          "Blindly scaling up dozens more application worker containers hitting the same saturated database row.",
          "Precomputing product read pages and adding a Redis fast pre-gate while keeping SQL authoritative."
        ],
        correct: 1,
        explanation: "Adding more app workers onto a single hot row multiplies database connections and lock queues, cascading the outage to every other endpoint."
      },
      {
        question: "An order has been stuck in `PENDING_PAYMENT` for 45 minutes and the customer says their card was charged. What is the safest ops recovery workflow?",
        options: [
          "Run a manual `UPDATE orders SET status = 'CONFIRMED'` in the production database.",
          "Use an audited Admin 'Sync With Gateway' action that queries the provider server-to-server and invokes the same idempotent domain confirmation or release service.",
          "Ask the customer to place a second order while leaving the first untouched."
        ],
        correct: 1,
        explanation: "Raw SQL edits bypass stock commits, outbox events, and audit logs. A server-to-server sync routed through your idempotent domain service keeps every subsystem consistent."
      }
    ],
    notes: [
      "Use `TransactionTestCase` + `threading.Barrier(2)` against real PostgreSQL to deterministically test last-unit and last-coupon races.",
      "Protect hot SKU rows during flash sales with PgBouncer, `lock_timeout`, checkout queueing, and optional Redis pre-gates (never replacing SQL truth).",
      "Give support/ops an audited 'Sync With Gateway' action instead of manual production SQL updates."
    ]
  },

  // =========================================================================
  // MODULE 10 — CHAPTERS 22–30 (9 beats)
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
        spoken: "Prevent building the wrong system efficiently by clarifying four areas upfront: business model, commercial rules like tax and discount stacking, operational rules like split shipments and warehouses, and technical constraints like peak traffic spikes and privacy.",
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
        spoken: "Learn ecommerce by building one realistic store across seven focused phases: domain lifecycles, catalog and cart, decimal pricing and atomic inventory, idempotent checkout and state machines, sandbox payments, split fulfilment and returns, and production readiness.",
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
        spoken: "Use Django, DRF, PostgreSQL, Redis, Celery, Docker Compose, and real concurrency tests. Measure success with twelve concrete acceptance criteria—like preventing duplicate orders on retries, never restocking damaged returns, and recovering failed jobs cleanly.",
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
        tag: "Ch 27 & 29 · Production Incident Playbook",
        headline: "Debugging 'My Card Was Charged, But I Have No Order!'",
        spoken: "Put everything together with the classic on-call ticket: a customer says money left their card, yet they have no confirmed order. Follow five exact steps. First, locate the Order and every PaymentAttempt by customer or timestamp. Second, inspect PaymentEvent logs for rejected signatures, amount mismatches, or errors. Third, check the gateway dashboard using provider reference to confirm whether the charge is merely an Authorization hold or truly Captured. Fourth, verify reservation and stock state. Fifth, execute either your idempotent Sync-With-Gateway confirmation or an audited void or refund—never a blind SQL tweak.",
        visualType: "pipeline",
        items: [
          { step: "01", label: "Locate Attempts", sub: "Order + PaymentAttempt" },
          { step: "02", label: "Inspect Events", sub: "Webhook Errors / HMAC" },
          { step: "03", label: "Check Gateway", sub: "Auth Hold vs Captured?" },
          { step: "04", label: "Check Stock", sub: "Reservation Active?" },
          { step: "05", label: "Safe Action", sub: "Idempotent Sync / Refund" }
        ]
      },
      {
        id: "m10-c8",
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
        id: "m10-c9",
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
        question: "A customer opens a support ticket: 'My bank SMS says I was charged, but the app shows no order!' What is your FIRST diagnostic step?",
        options: [
          "Immediately issue a manual refund from the gateway dashboard before checking internal tables.",
          "Trace the customer's Order, PaymentAttempt, and PaymentEvent rows, then verify at the gateway whether the charge is a pending Auth hold vs Captured payment.",
          "Ask the customer to clear browser cookies and retry checkout."
        ],
        correct: 1,
        explanation: "Many 'charged' SMS alerts are temporary authorization holds that auto-release, or missed webhooks waiting for safe sync. Always inspect internal attempts, events, and gateway state before touching money."
      },
      {
        question: "What is the best first-week strategy when joining an existing ecommerce backend team?",
        options: [
          "Propose splitting the monolith into microservices to clean up old code.",
          "Trace real business flows end-to-end: one successful order, one failed payment, all inventory write paths, webhook handlers, and stuck-order recovery.",
          "Replace all Django ORM models with raw SQL before reading incident history."
        ],
        correct: 1,
        explanation: "Discover the real source of truth, state transitions, write paths, and operational pain points before proposing architectural changes."
      },
      {
        question: "What is the core engineering tradeoff in ecommerce backend development?",
        options: [
          "Correctness beats raw checkout speed: a slightly slower checkout is far better than double-charging, overselling, or losing a confirmed payment.",
          "Caching inventory and payment states aggressively in Redis is always worth occasional oversells.",
          "Using eventual consistency everywhere simplifies accounting and eliminates locks."
        ],
        correct: 0,
        explanation: "Money and stock invariants are sacred—optimize read paths aggressively, while preserving strict transactional integrity on checkout, stock, and payments."
      }
    ],
    notes: [
      "Incident triage for 'charged with no order': Order/PaymentAttempt → PaymentEvent logs → Gateway status (Auth hold vs Captured) → Reservation state → Idempotent Sync or Audited Void/Refund.",
      "Review all 22 interview questions in the 🎯 Interview (22) tab by framing each answer around: Business Invariant → Failure Scenario → DB Mechanism → Test & Monitor.",
      "Use Ch 29's 6-category reference checklist before marking any ecommerce feature production-ready."
    ]
  }
];
