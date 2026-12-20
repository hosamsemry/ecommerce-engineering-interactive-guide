// 10 Bespoke Interactive Simulators & Labs — one per module
// Each lab renders into `container` and receives `sfx(type)` for Web Audio feedback.

window.renderInteractiveLab = function (moduleId, container, sfx) {
  container.innerHTML = "";
  const builder = LABS[moduleId];
  if (builder) {
    builder(container, sfx || (() => {}));
  }
};

const LABS = {
  // -------------------------------------------------------------------------
  // MODULE 1: 13-Domain Architecture & Vocabulary Explorer
  // -------------------------------------------------------------------------
  "module-01": (el, sfx) => {
    const domains = [
      { name: "Catalog", owns: "Products, categories, attributes, variants, images", bug: "Confusing Product with SKU or hard-deleting products linked to old orders.", terms: "Product · SKU · Variant · Bundle/Kit" },
      { name: "Pricing", owns: "Base prices, sale prices, price lists, currencies, rounding", bug: "Using binary floats or recalculating historical orders from today's price.", terms: "List Price · Tax-Inclusive · Price Snapshot" },
      { name: "Inventory", owns: "Stock balances, reservations, warehouses, stock movements", bug: "Two concurrent buyers reserving the last unit (overselling).", terms: "On Hand · Reserved · Available · Backorder" },
      { name: "Cart", owns: "Customer's mutable temporary purchase selection & guest merge", bug: "Treating the cart as an authoritative order without revalidation.", terms: "Guest Cart · Cart Merge · Abandoned Cart" },
      { name: "Checkout", owns: "Address validation, shipping quote, discounts, final server total", bug: "Trusting client-supplied totals or holding DB transactions across HTTP calls.", terms: "Checkout Quote · Revalidation" },
      { name: "Orders", owns: "Durable commercial record of what the customer agreed to buy", bug: "Using one `is_paid` boolean instead of separate state machines.", terms: "Order Line · State Machine · Status History" },
      { name: "Payments", owns: "Payment attempts, provider refs, webhooks, refunds, reconciliation", bug: "Trusting `/payment/success` redirect or processing duplicate webhooks twice.", terms: "Auth · Capture · Void · Settlement · Chargeback" },
      { name: "Promotions", owns: "Coupons, campaigns, stacking rules, redemption limits", bug: "Race conditions exceeding a single-use coupon limit or client-trusted discounts.", terms: "Coupon · Stacking · Usage Limit" },
      { name: "Shipping", owns: "Packages, carriers, labels, tracking events, COD delivery", bug: "Assuming 1 Order == 1 Shipment when split fulfilment is needed.", terms: "Fulfilment · Split Shipment · Partial Fulfilment" },
      { name: "Returns", owns: "RMA requests, pickup, warehouse inspection, restocking, refunds", bug: "Auto-restocking returned items before inspecting for damage.", terms: "RMA · Inspection · Exchange · Refund" },
      { name: "Customer", owns: "Accounts, saved addresses, preferences, guest checkout", bug: "Missing object-level auth (IDOR) or mutating old order addresses.", terms: "Address Snapshot · Ownership Check" },
      { name: "Admin / Ops", owns: "Product management, stuck orders, support overrides, audit logs", bug: "Broad unaudited staff permissions with no recovery workflow.", terms: "RBAC · Audit Trail · Stuck-Order Queue" },
      { name: "Finance", owns: "Tax, payment fees, settlement matching, accounting exports", bug: "Equating GMV with collected revenue or skipping provider reconciliation.", terms: "GMV · Settlement · Reconciliation" }
    ];

    let selected = 0;
    el.innerHTML = `
      <div class="lab-grid-2">
        <div>
          <div class="lab-label">Click any of the 13 Ecommerce Domains</div>
          <div class="domain-tiles" id="m1-tiles"></div>
        </div>
        <div class="lab-card" id="m1-detail"></div>
      </div>
    `;

    const tilesEl = el.querySelector("#m1-tiles");
    const detailEl = el.querySelector("#m1-detail");

    function render() {
      tilesEl.innerHTML = domains
        .map(
          (d, i) =>
            `<button class="domain-tile ${i === selected ? "active" : ""}" data-idx="${i}">${d.name}</button>`
        )
        .join("");
      const d = domains[selected];
      detailEl.innerHTML = `
        <div class="lab-badge">Domain #${selected + 1} of 13</div>
        <h4 class="lab-h4">${d.name}</h4>
        <div class="lab-kv"><span>Owns</span><p>${d.owns}</p></div>
        <div class="lab-kv warn"><span>Hardest Boundary Bug</span><p>${d.bug}</p></div>
        <div class="lab-kv"><span>Key Vocabulary</span><p class="mono">${d.terms}</p></div>
      `;
      tilesEl.querySelectorAll("button").forEach((btn) => {
        btn.onclick = () => {
          selected = Number(btn.dataset.idx);
          sfx("click");
          render();
        };
      });
    }
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 2: SKU Matrix, Float-Bug Lab & Immutable Price Snapshot Simulator
  // -------------------------------------------------------------------------
  "module-02": (el, sfx) => {
    let catalogPriceCents = 2500;
    let qty = 3;
    let couponPct = 10;
    let taxInclusive = false;
    let orderSnapshot = null;

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">Live Pricing & Float Drift Lab</div>
          <div class="lab-controls-col">
            <label class="lab-row">
              <span>Catalog Unit Price (SKU: TSHIRT-BLK-M): <strong id="m2-price-lbl">$25.00</strong></span>
              <input type="range" id="m2-price" min="1000" max="6000" step="100" value="2500" />
            </label>
            <label class="lab-row">
              <span>Quantity: <strong id="m2-qty-lbl">3</strong></span>
              <input type="range" id="m2-qty" min="1" max="10" value="3" />
            </label>
            <div class="lab-btn-row wrap">
              <button class="lab-btn" id="m2-tax-toggle">Mode: Tax-Exclusive (+14%)</button>
              <button class="lab-btn primary" id="m2-place">Place Order (Snapshot)</button>
            </div>
          </div>
          <div class="lab-mono-box" id="m2-calc"></div>
        </div>
        <div class="lab-card">
          <div class="lab-badge">Historical Order Snapshot vs Live Catalog</div>
          <div id="m2-snapshot"></div>
          <div class="lab-mini-note">
            <strong>Float Trap Demo:</strong> In binary float, <code>0.1 + 0.2 = <span class="bad">${(0.1 + 0.2).toString()}</span></code>.
            In integer minor units: <code>10 + 20 = <span class="good">30 cents ($0.30)</span></code>.
          </div>
        </div>
      </div>
    `;

    const fmt = (cents) => `$${(cents / 100).toFixed(2)}`;
    const priceInput = el.querySelector("#m2-price");
    const qtyInput = el.querySelector("#m2-qty");
    const taxBtn = el.querySelector("#m2-tax-toggle");
    const placeBtn = el.querySelector("#m2-place");
    const calcEl = el.querySelector("#m2-calc");
    const snapEl = el.querySelector("#m2-snapshot");

    function compute() {
      const subtotal = catalogPriceCents * qty;
      const discount = Math.round(subtotal * (couponPct / 100));
      const afterDisc = subtotal - discount;
      let tax, total;
      if (taxInclusive) {
        total = afterDisc;
        tax = Math.round(afterDisc - afterDisc / 1.14);
      } else {
        tax = Math.round(afterDisc * 0.14);
        total = afterDisc + tax;
      }
      return { subtotal, discount, tax, total, unit: catalogPriceCents, qty };
    }

    function render() {
      el.querySelector("#m2-price-lbl").textContent = fmt(catalogPriceCents);
      el.querySelector("#m2-qty-lbl").textContent = qty;
      taxBtn.textContent = taxInclusive ? "Mode: Tax-Inclusive (14% inside)" : "Mode: Tax-Exclusive (+14% added)";
      const c = compute();
      calcEl.innerHTML = `
        <div>Subtotal (${qty} × ${fmt(c.unit)}): <span>${fmt(c.subtotal)}</span></div>
        <div>Coupon (-10% server-validated): <span class="good">−${fmt(c.discount)}</span></div>
        <div>Tax (14% ${taxInclusive ? "included" : "added"}): <span>${fmt(c.tax)}</span></div>
        <div class="total-line">Amount Due (USD minor units: ${c.total}): <strong>${fmt(c.total)} USD</strong></div>
      `;

      if (!orderSnapshot) {
        snapEl.innerHTML = `<p class="lab-muted">Click <strong>"Place Order (Snapshot)"</strong>, then drag the Catalog Unit Price slider to see why OrderLine snapshots protect historical orders!</p>`;
      } else {
        const drifted = orderSnapshot.unit !== catalogPriceCents;
        snapEl.innerHTML = `
          <div class="snap-box ${drifted ? "protected" : ""}">
            <div class="snap-title">OrderLine #4091 — Frozen at Purchase Time</div>
            <div class="mono small">SKU: TSHIRT-BLK-M · Currency: USD</div>
            <div class="mono small">Snapshot Unit Price: <strong>${fmt(orderSnapshot.unit)}</strong> (Live catalog now: ${fmt(catalogPriceCents)})</div>
            <div class="mono small">Qty: ${orderSnapshot.qty} · Discount: −${fmt(orderSnapshot.discount)} · Tax: ${fmt(orderSnapshot.tax)}</div>
            <div class="mono small">Frozen Line Total: <strong class="good">${fmt(orderSnapshot.total)} USD</strong></div>
            ${drifted ? `<div class="snap-pill good">✓ Catalog changed, historical order total untouched!</div>` : `<div class="snap-pill">Now drag the Catalog Price slider ↑ or ↓ to test immutability!</div>`}
          </div>
        `;
      }
    }

    priceInput.oninput = (e) => { catalogPriceCents = Number(e.target.value); render(); };
    qtyInput.oninput = (e) => { qty = Number(e.target.value); render(); };
    taxBtn.onclick = () => { taxInclusive = !taxInclusive; sfx("click"); render(); };
    placeBtn.onclick = () => { orderSnapshot = compute(); sfx("success"); render(); };
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 3: Live Overselling Race-Condition & Reservation Simulator
  // -------------------------------------------------------------------------
  "module-03": (el, sfx) => {
    let safeMode = false;
    let onHand = 1;
    let reserved = 0;
    let ledger = [{ ts: "09:00", delta: "+1", reason: "Purchase Receipt #PO-101", ref: "WH-CAIRO" }];
    let logMsg = "Stock is 1. Click 'Simulate 2 Simultaneous Buyers' to watch what happens!";
    let logClass = "";
    let expiryTimer = null;

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">Concurrency Mode</div>
          <div class="lab-btn-row wrap">
            <button class="lab-btn" id="m3-mode-unsafe">Unsafe (Read → Write)</button>
            <button class="lab-btn" id="m3-mode-safe">Safe (SELECT FOR UPDATE)</button>
          </div>
          <div class="stock-meters" id="m3-meters"></div>
          <div class="lab-btn-row wrap" style="margin-top:10px">
            <button class="lab-btn primary" id="m3-race">⚡ Simulate 2 Simultaneous Buyers</button>
            <button class="lab-btn" id="m3-expire">⏱ Expire Reservation</button>
            <button class="lab-btn" id="m3-reset">↺ Reset Stock=1</button>
          </div>
          <div class="lab-status-box" id="m3-log"></div>
        </div>
        <div class="lab-card">
          <div class="lab-badge">Auditable Stock Movement Ledger</div>
          <div class="ledger-list" id="m3-ledger"></div>
        </div>
      </div>
    `;

    const unsafeBtn = el.querySelector("#m3-mode-unsafe");
    const safeBtn = el.querySelector("#m3-mode-safe");
    const metersEl = el.querySelector("#m3-meters");
    const logEl = el.querySelector("#m3-log");
    const ledgerEl = el.querySelector("#m3-ledger");

    function render() {
      const avail = onHand - reserved;
      unsafeBtn.classList.toggle("active-danger", !safeMode);
      safeBtn.classList.toggle("active-good", safeMode);

      metersEl.innerHTML = `
        <div class="meter"><span>ON HAND</span><strong>${onHand}</strong></div>
        <div class="meter"><span>RESERVED</span><strong>${reserved}</strong></div>
        <div class="meter ${avail < 0 ? "danger" : avail === 0 ? "warn" : "good"}"><span>AVAILABLE</span><strong>${avail}</strong></div>
      `;
      logEl.className = `lab-status-box ${logClass}`;
      logEl.innerHTML = logMsg;
      ledgerEl.innerHTML = ledger
        .slice()
        .reverse()
        .map(
          (r) => `<div class="ledger-row"><span class="mono">${r.ts}</span><strong class="${r.delta.startsWith("+") ? "good" : "bad"}">${r.delta}</strong><span>${r.reason}</span><em class="mono">${r.ref}</em></div>`
        )
        .join("");
    }

    unsafeBtn.onclick = () => { safeMode = false; sfx("click"); render(); };
    safeBtn.onclick = () => { safeMode = true; sfx("lock"); render(); };

    el.querySelector("#m3-race").onclick = () => {
      const now = new Date().toTimeString().slice(3, 8);
      if (onHand - reserved <= 0) {
        sfx("error");
        logClass = "warn";
        logMsg = "No available stock left. Reset stock or expire a reservation first.";
        render();
        return;
      }
      if (!safeMode) {
        // Both read available=1 concurrently and reserve!
        reserved += 2;
        ledger.push({ ts: now, delta: "-1", reason: "Buyer A Reserved (unprotected)", ref: "ORD-A" });
        ledger.push({ ts: now, delta: "-1", reason: "Buyer B Reserved (RACE BUG!)", ref: "ORD-B" });
        sfx("collision");
        logClass = "danger";
        logMsg = "🚨 <strong>OVERSELL!</strong> Buyer A & Buyer B both read <code>available=1</code> before either wrote. Available dropped to <strong>-1</strong>!";
      } else {
        reserved += 1;
        ledger.push({ ts: now, delta: "-1", reason: "Buyer A Reserved (Row Lock OK)", ref: "ORD-A" });
        sfx("lock");
        logClass = "good";
        logMsg = "✅ <strong>SAFE!</strong> PostgreSQL row lock serialized both requests: Buyer A reserved unit #1; Buyer B saw <code>available=0</code> and received clean <code>409 Out of Stock</code>.";
      }
      render();
    };

    el.querySelector("#m3-expire").onclick = () => {
      if (reserved <= 0) { sfx("click"); return; }
      const now = new Date().toTimeString().slice(3, 8);
      reserved -= 1;
      ledger.push({ ts: now, delta: "+1", reason: "Reservation Expired (Celery Sweep)", ref: "JOB-EXP" });
      sfx("success");
      logClass = "good";
      logMsg = "⏱ Background expiry worker released 1 unpaid reservation back to <code>available</code> stock.";
      render();
    };

    el.querySelector("#m3-reset").onclick = () => {
      clearTimeout(expiryTimer);
      onHand = 1; reserved = 0;
      ledger = [{ ts: "09:00", delta: "+1", reason: "Purchase Receipt #PO-101", ref: "WH-CAIRO" }];
      logClass = "";
      logMsg = "Stock reset to 1. Compare Unsafe Mode vs Safe Locking Mode!";
      sfx("click");
      render();
    };

    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 4: Interactive 4-Dimension Order State Machine Simulator
  // -------------------------------------------------------------------------
  "module-04": (el, sfx) => {
    let state = {
      order: "PENDING_PAYMENT",
      payment: "PENDING",
      fulfilment: "UNFULFILLED",
      ret: "NONE",
      orderedQty: 2,
      fulfilledQty: 0,
      returnedQty: 0,
      refundedQty: 0
    };
    let audit = ["Order #881 created (2× Classic T-Shirt) → PENDING_PAYMENT"];
    let feedback = "Click domain actions to evolve the 4 independent state dimensions.";
    let fbType = "";

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">4 Independent State Dimensions</div>
          <div class="dim-cards" id="m4-dims"></div>
          <div class="lab-mono-box small" id="m4-qtys"></div>
          <div class="lab-btn-row wrap" style="margin-top:10px" id="m4-actions"></div>
          <div class="lab-status-box" id="m4-fb"></div>
        </div>
        <div class="lab-card">
          <div class="lab-badge">Immutable Status History / Audit Log</div>
          <div class="ledger-list" id="m4-audit"></div>
        </div>
      </div>
    `;

    const actions = [
      {
        label: "1. Capture Payment",
        run: () => {
          if (state.order !== "PENDING_PAYMENT") return err("Illegal: Payment already finalized or order cancelled.");
          state.payment = "CAPTURED";
          state.order = "CONFIRMED";
          ok("Webhook verified: Payment → CAPTURED, Order → CONFIRMED (still UNFULFILLED!).");
        }
      },
      {
        label: "2. Partial Ship (1/2)",
        run: () => {
          if (!["CONFIRMED", "PROCESSING"].includes(state.order)) return err("Illegal: Cannot ship before order is CONFIRMED.");
          if (state.fulfilledQty >= state.orderedQty) return err("Already fully fulfilled.");
          state.fulfilledQty += 1;
          state.order = state.fulfilledQty === state.orderedQty ? "SHIPPED" : "PROCESSING";
          state.fulfilment = state.fulfilledQty === state.orderedQty ? "FULFILLED" : "PARTIALLY_FULFILLED";
          ok(`Dispatched 1 unit (${state.fulfilledQty}/${state.orderedQty}). Fulfilment → ${state.fulfilment}.`);
        }
      },
      {
        label: "3. Deliver",
        run: () => {
          if (state.order !== "SHIPPED") return err("Illegal: Order must be SHIPPED before DELIVERED.");
          state.order = "DELIVERED";
          ok("Carrier confirmed delivery: Order → DELIVERED.");
        }
      },
      {
        label: "4. Partial Return + Refund",
        run: () => {
          if (state.fulfilledQty === 0) return err("Illegal: Nothing fulfilled yet to return.");
          if (state.returnedQty >= state.fulfilledQty) return err("All fulfilled units already returned.");
          state.returnedQty += 1;
          state.refundedQty += 1;
          state.ret = "COMPLETED";
          state.payment = state.refundedQty === state.orderedQty ? "REFUNDED" : "PARTIALLY_REFUNDED";
          ok(`Returned & refunded 1 unit. Order stays ${state.order}, Payment → ${state.payment}, Return → COMPLETED.`);
        }
      },
      {
        label: "🚫 Try Illegal Jump",
        danger: true,
        run: () => err("Domain Guard Rejected: Cannot jump directly from " + state.order + " → PENDING_PAYMENT!")
      },
      {
        label: "↺ Reset",
        run: () => {
          state = { order: "PENDING_PAYMENT", payment: "PENDING", fulfilment: "UNFULFILLED", ret: "NONE", orderedQty: 2, fulfilledQty: 0, returnedQty: 0, refundedQty: 0 };
          audit = ["Order #881 reset → PENDING_PAYMENT"];
          fbType = ""; feedback = "State machine reset."; sfx("click"); render();
        }
      }
    ];

    function ok(msg) {
      fbType = "good"; feedback = "✅ " + msg;
      audit.push(msg);
      sfx("success");
      render();
    }
    function err(msg) {
      fbType = "danger"; feedback = "🛑 " + msg;
      audit.push("[BLOCKED] " + msg);
      sfx("error");
      render();
    }

    function render() {
      el.querySelector("#m4-dims").innerHTML = `
        <div class="dim-pill"><span>Order</span><strong style="color:#38bdf8">${state.order}</strong></div>
        <div class="dim-pill"><span>Payment</span><strong style="color:#34d399">${state.payment}</strong></div>
        <div class="dim-pill"><span>Fulfilment</span><strong style="color:#fbbf24">${state.fulfilment}</strong></div>
        <div class="dim-pill"><span>Return</span><strong style="color:#f472b6">${state.ret}</strong></div>
      `;
      el.querySelector("#m4-qtys").innerHTML = `OrderLine Quantities → Ordered: <strong>${state.orderedQty}</strong> | Fulfilled: <strong>${state.fulfilledQty}</strong> | Returned: <strong>${state.returnedQty}</strong> | Refunded: <strong>${state.refundedQty}</strong>`;
      const actEl = el.querySelector("#m4-actions");
      actEl.innerHTML = actions.map((a, i) => `<button class="lab-btn ${a.danger ? "danger" : ""}" data-i="${i}">${a.label}</button>`).join("");
      actEl.querySelectorAll("button").forEach((b) => (b.onclick = () => actions[Number(b.dataset.i)].run()));
      const fbEl = el.querySelector("#m4-fb");
      fbEl.className = `lab-status-box ${fbType}`;
      fbEl.textContent = feedback;
      el.querySelector("#m4-audit").innerHTML = audit.slice().reverse().map((x, idx) => `<div class="ledger-row"><span class="mono">#${audit.length - idx}</span><span>${x}</span></div>`).join("");
    }
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 5: Payment Webhook Chaos & Idempotency Lab
  // -------------------------------------------------------------------------
  "module-05": (el, sfx) => {
    let idempotencyOn = true;
    let sigVerifyOn = true;
    let processedEvents = new Set();
    let fulfilmentJobs = 0;
    let stockDeducted = 0;
    let orderState = "PENDING_PAYMENT";
    let eventsLog = [];

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">Defense Toggles</div>
          <div class="lab-btn-row wrap">
            <button class="lab-btn" id="m5-idem">UNIQUE(provider_event_id): ON</button>
            <button class="lab-btn" id="m5-sig">HMAC Signature Check: ON</button>
          </div>
          <div class="stock-meters" id="m5-stats" style="margin-top:10px"></div>
          <div class="lab-btn-row wrap" style="margin-top:10px">
            <button class="lab-btn primary" id="m5-dup5">⚡ Fire 5× Duplicate Webhooks</button>
            <button class="lab-btn" id="m5-noredir">🌐 Browser Closed Before Redirect</button>
            <button class="lab-btn danger" id="m5-tamper">☠ Spoofed Signature</button>
            <button class="lab-btn" id="m5-reset">↺ Reset</button>
          </div>
        </div>
        <div class="lab-card">
          <div class="lab-badge">PaymentEvent Webhook Log</div>
          <div class="ledger-list" id="m5-log"></div>
        </div>
      </div>
    `;

    function handleWebhook(evId, validSig, note) {
      if (sigVerifyOn && !validSig) {
        sfx("error");
        eventsLog.push({ ok: false, text: `401 REJECTED (${evId}): Invalid HMAC signature — spoof blocked!` });
        return;
      }
      if (idempotencyOn && processedEvents.has(evId)) {
        sfx("click");
        eventsLog.push({ ok: true, text: `200 NO-OP (${evId}): Duplicate caught by DB UNIQUE constraint.` });
        return;
      }
      processedEvents.add(evId);
      orderState = "CONFIRMED";
      fulfilmentJobs += 1;
      stockDeducted += 1;
      const badDup = fulfilmentJobs > 1;
      sfx(badDup ? "collision" : "webhook");
      eventsLog.push({
        ok: !badDup,
        text: badDup
          ? `🚨 BUG (${evId}): Duplicate processed! Fulfilment job #${fulfilmentJobs} created & stock deducted again!`
          : `✅ 200 OK (${evId}): ${note} Order → CONFIRMED, 1 fulfilment job queued.`
      });
    }

    function render() {
      const idemBtn = el.querySelector("#m5-idem");
      const sigBtn = el.querySelector("#m5-sig");
      idemBtn.textContent = `UNIQUE(provider_event_id): ${idempotencyOn ? "ON" : "OFF"}`;
      idemBtn.className = `lab-btn ${idempotencyOn ? "active-good" : "active-danger"}`;
      sigBtn.textContent = `HMAC Signature Check: ${sigVerifyOn ? "ON" : "OFF"}`;
      sigBtn.className = `lab-btn ${sigVerifyOn ? "active-good" : "active-danger"}`;

      el.querySelector("#m5-stats").innerHTML = `
        <div class="meter"><span>ORDER</span><strong>${orderState}</strong></div>
        <div class="meter ${fulfilmentJobs > 1 ? "danger" : "good"}"><span>FULFIL JOBS</span><strong>${fulfilmentJobs}</strong></div>
        <div class="meter ${stockDeducted > 1 ? "danger" : "good"}"><span>STOCK DEDUCTED</span><strong>${stockDeducted}</strong></div>
      `;
      el.querySelector("#m5-log").innerHTML = eventsLog.length
        ? eventsLog.slice().reverse().map((e) => `<div class="ledger-row"><span class="${e.ok ? "good" : "bad"}">${e.text}</span></div>`).join("")
        : `<p class="lab-muted">Toggle guards ON/OFF and fire chaos events to test webhook safety.</p>`;
    }

    el.querySelector("#m5-idem").onclick = () => { idempotencyOn = !idempotencyOn; sfx("click"); render(); };
    el.querySelector("#m5-sig").onclick = () => { sigVerifyOn = !sigVerifyOn; sfx("click"); render(); };
    el.querySelector("#m5-dup5").onclick = () => {
      for (let i = 0; i < 5; i++) handleWebhook("evt_pay_991", true, "Verified amount+currency.");
      render();
    };
    el.querySelector("#m5-noredir").onclick = () => {
      handleWebhook("evt_pay_991", true, "Customer closed browser, but signed server webhook still confirmed payment!");
      render();
    };
    el.querySelector("#m5-tamper").onclick = () => {
      handleWebhook("evt_fake_666", false, "Spoofed webhook accepted without signature check!");
      render();
    };
    el.querySelector("#m5-reset").onclick = () => {
      processedEvents = new Set(); fulfilmentJobs = 0; stockDeducted = 0; orderState = "PENDING_PAYMENT"; eventsLog = [];
      sfx("click"); render();
    };
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 6: Split-Shipment, Return Inspection & Address Snapshot Lab
  // -------------------------------------------------------------------------
  "module-06": (el, sfx) => {
    let availableStock = 4;
    let damagedStock = 0;
    let rmaStatus = "RECEIVED_AT_WAREHOUSE";
    let savedAddr = "12 Tahrir St, Cairo";
    const orderAddrSnapshot = "12 Tahrir St, Cairo";
    let msg = "Inspect the returned jacket below — notice stock does NOT auto-restock until inspected!";

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">RMA Warehouse Inspection (Ch 10)</div>
          <div class="stock-meters" id="m6-stock"></div>
          <p class="lab-muted" style="margin:8px 0">Returned Item: <strong>1× Denim Jacket</strong> (Status: <span id="m6-rma" class="mono"></span>)</p>
          <div class="lab-btn-row wrap">
            <button class="lab-btn active-good" id="m6-sellable">✓ Classify Sellable (+1 Stock)</button>
            <button class="lab-btn danger" id="m6-damaged">⚠ Classify Damaged (Quarantine)</button>
            <button class="lab-btn" id="m6-reset">↺ Reset</button>
          </div>
          <div class="lab-status-box" id="m6-msg" style="margin-top:8px"></div>
        </div>
        <div class="lab-card">
          <div class="lab-badge">Address Snapshot & Split Shipments (Ch 9 & 11)</div>
          <div class="lab-mono-box small">
            <div>Order #502 → <strong>2 Split Shipments</strong>:</div>
            <div>• PKG-1 (Cairo WH · Aramex): <span class="good">DELIVERED</span></div>
            <div>• PKG-2 (Alex WH · Bosta): <span style="color:#fbbf24">IN_TRANSIT</span></div>
          </div>
          <div class="lab-controls-col" style="margin-top:10px">
            <label class="lab-row">
              <span>Customer's Saved Address (Editable):</span>
              <input type="text" id="m6-addr" value="12 Tahrir St, Cairo" class="lab-input" />
            </label>
            <div class="snap-box protected">
              <div class="mono small">Historical Order #502 Snapshot: <strong class="good">${orderAddrSnapshot}</strong></div>
              <div class="mono small" id="m6-addr-note">Edit the saved address above — the historical order address never silently mutates!</div>
            </div>
          </div>
        </div>
      </div>
    `;

    function render() {
      el.querySelector("#m6-stock").innerHTML = `
        <div class="meter good"><span>AVAILABLE</span><strong>${availableStock}</strong></div>
        <div class="meter warn"><span>QUARANTINED</span><strong>${damagedStock}</strong></div>
      `;
      el.querySelector("#m6-rma").textContent = rmaStatus;
      el.querySelector("#m6-msg").textContent = msg;
      const changed = savedAddr.trim() !== orderAddrSnapshot;
      el.querySelector("#m6-addr-note").innerHTML = changed
        ? `<span class="good">✓ Saved address changed to "${savedAddr}", while Order #502 kept its original snapshot!</span>`
        : "Edit the saved address above — the historical order address never silently mutates!";
    }

    el.querySelector("#m6-sellable").onclick = () => {
      if (rmaStatus !== "RECEIVED_AT_WAREHOUSE") { sfx("error"); return; }
      availableStock += 1; rmaStatus = "RESTOCKED_&_REFUNDED";
      msg = "✅ Inspected & confirmed sellable → +1 added to available inventory & refund triggered.";
      sfx("success"); render();
    };
    el.querySelector("#m6-damaged").onclick = () => {
      if (rmaStatus !== "RECEIVED_AT_WAREHOUSE") { sfx("error"); return; }
      damagedStock += 1; rmaStatus = "QUARANTINED_&_REFUNDED";
      msg = "🛡️ Marked DAMAGED → Quarantined (+0 available stock). Prevented reselling broken merchandise!";
      sfx("lock"); render();
    };
    el.querySelector("#m6-reset").onclick = () => {
      availableStock = 4; damagedStock = 0; rmaStatus = "RECEIVED_AT_WAREHOUSE";
      msg = "Reset. Ready for warehouse inspection."; sfx("click"); render();
    };
    el.querySelector("#m6-addr").oninput = (e) => { savedAddr = e.target.value; render(); };
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 7: Dual-Write Crash vs Transactional Outbox Simulator
  // -------------------------------------------------------------------------
  "module-07": (el, sfx) => {
    let useOutbox = false;
    let state = { dbOrder: "—", outboxRow: "—", celeryQueue: "—", status: "Ready. Trigger a crash right after DB commit to compare patterns.", cls: "" };

    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-btn-row wrap" style="justify-content:space-between;align-items:center">
          <div class="lab-btn-row wrap">
            <button class="lab-btn" id="m7-dual">Dual-Write (DB then Celery)</button>
            <button class="lab-btn" id="m7-outbox">Transactional Outbox</button>
          </div>
          <div class="lab-btn-row wrap">
            <button class="lab-btn danger" id="m7-crash">💥 Commit Order & Crash Process</button>
            <button class="lab-btn primary" id="m7-relay">▶ Run Outbox Relay Worker</button>
          </div>
        </div>
        <div class="outbox-flow" id="m7-flow"></div>
        <div class="lab-status-box" id="m7-status"></div>
      </div>
    `;

    function render() {
      el.querySelector("#m7-dual").className = `lab-btn ${!useOutbox ? "active-danger" : ""}`;
      el.querySelector("#m7-outbox").className = `lab-btn ${useOutbox ? "active-good" : ""}`;
      el.querySelector("#m7-relay").disabled = !useOutbox || state.outboxRow !== "PENDING";

      el.querySelector("#m7-flow").innerHTML = `
        <div class="flow-node"><span>PostgreSQL: orders</span><strong>${state.dbOrder}</strong></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node ${state.outboxRow === "PENDING" ? "pulse" : ""}"><span>PostgreSQL: outbox_events</span><strong>${state.outboxRow}</strong></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node ${state.celeryQueue.includes("LOST") ? "danger" : state.celeryQueue.includes("DELIVERED") ? "good" : ""}"><span>Celery / Broker</span><strong>${state.celeryQueue}</strong></div>
      `;
      const st = el.querySelector("#m7-status");
      st.className = `lab-status-box ${state.cls}`;
      st.innerHTML = state.status;
    }

    el.querySelector("#m7-dual").onclick = () => {
      useOutbox = false;
      state = { dbOrder: "—", outboxRow: "Not Used", celeryQueue: "—", status: "Dual-Write mode selected. Now trigger a crash after commit!", cls: "" };
      sfx("click"); render();
    };
    el.querySelector("#m7-outbox").onclick = () => {
      useOutbox = true;
      state = { dbOrder: "—", outboxRow: "Ready", celeryQueue: "—", status: "Transactional Outbox selected. Order + OutboxEvent commit in ONE SQL transaction!", cls: "" };
      sfx("lock"); render();
    };
    el.querySelector("#m7-crash").onclick = () => {
      if (!useOutbox) {
        state = {
          dbOrder: "ORDER #77 COMMITTED",
          outboxRow: "N/A",
          celeryQueue: "💀 EVENT LOST!",
          status: "🚨 <strong>DUAL-WRITE BUG:</strong> Process crashed after SQL COMMIT and before Celery publish. Order #77 exists in DB, but fulfilment & email NEVER ran!",
          cls: "danger"
        };
        sfx("collision");
      } else {
        state = {
          dbOrder: "ORDER #77 COMMITTED",
          outboxRow: "PENDING",
          celeryQueue: "Waiting for Relay",
          status: "🛡️ <strong>CRASH SURVIVED!</strong> Both Order #77 and OutboxEvent committed atomically. Click <strong>'Run Outbox Relay Worker'</strong> to recover!",
          cls: "warn"
        };
        sfx("lock");
      }
      render();
    };
    el.querySelector("#m7-relay").onclick = () => {
      state = {
        dbOrder: "ORDER #77 COMMITTED",
        outboxRow: "DELIVERED ✓",
        celeryQueue: "✅ TASK DELIVERED",
        status: "✅ <strong>RECOVERED!</strong> Outbox relay polled undelivered row, published to Celery (idempotent consumer), and marked it delivered.",
        cls: "good"
      };
      sfx("success"); render();
    };

    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 8: Interactive Ecommerce API Attack & Defense Console
  // -------------------------------------------------------------------------
  "module-08": (el, sfx) => {
    const attacks = [
      {
        name: "💲 Price Tamper",
        req: 'POST /api/orders/\n{ "sku": "LAPTOP-1", "qty": 1, "client_total": 1.00 }',
        res: "422 / Ignored client_total → Server recalculated $1,299.00",
        defense: "Never trust client-supplied prices, discounts, or shipping fees. Backend owns every pricing calculation."
      },
      {
        name: "🔓 IDOR / BOLA",
        req: "GET /api/orders/1042/\nAuthorization: Bearer <customer_B_token>",
        res: "404 Not Found (Object-level ownership failed)",
        defense: "Filter every query by `customer=request.user` in the backend; never rely on frontend hiding IDs."
      },
      {
        name: "🎟 Coupon Brute-Force",
        req: "POST /api/checkout/quote/ × 250/min\n{ \"coupon\": \"SAVE50_TRY_041\" }",
        res: "429 Too Many Requests (Rate-limited + lockout)",
        defense: "Apply strict per-IP/per-account rate limits on coupon, login, OTP, and checkout endpoints."
      },
      {
        name: "📦 Inventory Hoarding",
        req: "POST /api/orders/ × 50 bots\nHolding unpaid reservations on limited sneaker SKU",
        res: "429 Blocked (Per-customer limit + short TTL + bot defense)",
        defense: "Enforce per-account purchase/reservation caps, short reservation TTLs, and layered abuse controls."
      },
      {
        name: "🛡️ Rogue Staff Refund",
        req: "POST /api/payments/99/refunds/\nRole: catalog_editor (no refund permission)",
        res: "403 Forbidden + Security Audit Log Alert",
        defense: "Strict least-privilege RBAC, MFA for staff, and immutable audit logs on refunds & stock changes."
      }
    ];
    let idx = 0;

    el.innerHTML = `
      <div class="lab-grid-2">
        <div class="lab-card">
          <div class="lab-badge">Launch Simulated Ecommerce Attack</div>
          <div class="lab-btn-row wrap" id="m8-btns"></div>
          <pre class="lab-pre" id="m8-req" style="margin-top:10px"></pre>
        </div>
        <div class="lab-card" id="m8-res"></div>
      </div>
    `;

    function render() {
      const btns = el.querySelector("#m8-btns");
      btns.innerHTML = attacks.map((a, i) => `<button class="lab-btn ${i === idx ? "active-danger" : ""}" data-i="${i}">${a.name}</button>`).join("");
      btns.querySelectorAll("button").forEach((b) => {
        b.onclick = () => { idx = Number(b.dataset.i); sfx("error"); render(); };
      });
      const a = attacks[idx];
      el.querySelector("#m8-req").textContent = a.req;
      el.querySelector("#m8-res").innerHTML = `
        <div class="lab-badge">Backend Defense Response</div>
        <div class="lab-status-box good" style="margin-bottom:10px">🛡️ <strong>${a.res}</strong></div>
        <div class="lab-kv"><span>Why It Works</span><p>${a.defense}</p></div>
      `;
    }
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 9: Live Flash-Sale Load & Bottleneck Simulator
  // -------------------------------------------------------------------------
  "module-09": (el, sfx) => {
    let rps = 1800;
    const toggles = { indexes: false, cache: false, throttle: false, blindWorkers: false };

    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-row" style="margin-bottom:10px">
          <span>Flash-Sale Incoming Traffic: <strong id="m9-rps-lbl">1,800 RPS</strong></span>
          <input type="range" id="m9-rps" min="100" max="5000" step="100" value="1800" />
        </div>
        <div class="lab-btn-row wrap" id="m9-toggles"></div>
        <div class="stock-meters" id="m9-metrics" style="margin-top:12px"></div>
        <div class="lab-status-box" id="m9-verdict" style="margin-top:10px"></div>
      </div>
    `;

    const toggleMeta = [
      { key: "indexes", label: "SQL Indexes & Fix N+1" },
      { key: "cache", label: "Cache Safe Product Reads" },
      { key: "throttle", label: "Checkout Queue & Rate Limit" },
      { key: "blindWorkers", label: "⚠ Blindly Add 50 App Workers", bad: true }
    ];

    function render() {
      el.querySelector("#m9-rps-lbl").textContent = `${rps.toLocaleString()} RPS`;
      const tEl = el.querySelector("#m9-toggles");
      tEl.innerHTML = toggleMeta
        .map(
          (t) =>
            `<button class="lab-btn ${toggles[t.key] ? (t.bad ? "active-danger" : "active-good") : ""}" data-k="${t.key}">${toggles[t.key] ? "✓ " : ""}${t.label}</button>`
        )
        .join("");
      tEl.querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          const k = b.dataset.k;
          toggles[k] = !toggles[k];
          sfx(k === "blindWorkers" && toggles[k] ? "collision" : "click");
          render();
        };
      });

      // Compute realistic load model
      let dbLoad = rps / 22;
      if (toggles.indexes) dbLoad *= 0.45;
      if (toggles.cache) dbLoad *= 0.5;
      if (toggles.throttle) dbLoad *= 0.55;
      if (toggles.blindWorkers) dbLoad *= 1.65; // DB pool saturation worsens!
      dbLoad = Math.min(100, Math.round(dbLoad));

      const p99 = Math.round(45 + Math.pow(dbLoad / 10, 2.55) * (toggles.blindWorkers ? 1.4 : 1));
      const errRate = dbLoad > 85 ? Math.min(68, Math.round((dbLoad - 80) * 2.4)) : dbLoad > 70 ? 2 : 0.1;

      el.querySelector("#m9-metrics").innerHTML = `
        <div class="meter ${dbLoad > 80 ? "danger" : dbLoad > 60 ? "warn" : "good"}"><span>DB CPU & LOCKS</span><strong>${dbLoad}%</strong></div>
        <div class="meter ${p99 > 1200 ? "danger" : p99 > 400 ? "warn" : "good"}"><span>CHECKOUT p99</span><strong>${p99}ms</strong></div>
        <div class="meter ${errRate > 5 ? "danger" : errRate > 1 ? "warn" : "good"}"><span>5XX / TIMEOUTS</span><strong>${errRate}%</strong></div>
      `;

      const vEl = el.querySelector("#m9-verdict");
      if (toggles.blindWorkers && dbLoad > 75) {
        vEl.className = "lab-status-box danger";
        vEl.innerHTML = "🚨 <strong>Anti-pattern!</strong> Adding app workers while PostgreSQL is saturated piles up connections and lock waits!";
      } else if (dbLoad > 80) {
        vEl.className = "lab-status-box danger";
        vEl.innerHTML = "🔥 Database saturated! Enable SQL Indexes, Read Cache, and Checkout Queueing to survive the flash sale.";
      } else if (dbLoad > 55) {
        vEl.className = "lab-status-box warn";
        vEl.innerHTML = "⚠️ Elevated lock waits — add one more mitigation for safe flash-sale headroom.";
      } else {
        vEl.className = "lab-status-box good";
        vEl.innerHTML = "✅ <strong>Flash-Sale Ready!</strong> Bottleneck controlled with healthy DB lock waits, sub-second p99, and graceful backpressure.";
      }
    }

    el.querySelector("#m9-rps").oninput = (e) => { rps = Number(e.target.value); render(); };
    render();
  },

  // -------------------------------------------------------------------------
  // MODULE 10: 20 Mistakes, 7-Phase Roadmap & 12 Mental Models Deck
  // -------------------------------------------------------------------------
  "module-10": (el, sfx) => {
    const models = [
      "1. The cart is an intention; the order is a record of an agreement.",
      "2. The browser is never authoritative for price, stock, discount, payment, or permissions.",
      "3. A payment response, webhook, and settlement are different pieces of evidence.",
      "4. Every external integration can be slow, unavailable, duplicated, delayed, or ambiguous.",
      "5. Retries are normal; idempotency makes retries safe.",
      "6. Inventory is a concurrency problem, not just an integer column.",
      "7. Order, payment, fulfilment, and return have separate lifecycles.",
      "8. Historical transactions must preserve the facts true when they happened.",
      "9. Database constraints and transactions protect business invariants.",
      "10. Background jobs improve speed, but add eventual consistency & recovery duties.",
      "11. A modular monolith is often the best starting architecture.",
      "12. A feature isn't done until it can be observed, failure-tested, and recovered operationally."
    ];
    const mistakes = [
      "Treating the cart as the order",
      "Trusting totals, discounts, or shipping from frontend",
      "Treating browser redirect as proof of payment",
      "Assuming webhooks arrive once and in order",
      "Forgetting idempotency on orders, payments, refunds & jobs",
      "Using floating-point numbers for money",
      "Not snapshotting prices & addresses on orders",
      "One stock field across variants / warehouses",
      "Updating inventory without concurrency locks",
      "One status field for order/payment/fulfilment/return",
      "Dual-write without Transactional Outbox",
      "Hard-deleting products needed by old orders",
      "Auto-restocking returns before inspection",
      "Ignoring partial shipments & partial refunds",
      "Broad, unaudited support staff permissions",
      "Testing only happy-path flows (or only SQLite)",
      "Assuming cache is authoritative truth",
      "Premature microservices before domain clarity",
      "Reports without agreed metric definitions",
      "No admin recovery tools for stuck orders"
    ];
    const phases = [
      "Phase 1: Domain & Lifecycles — draw browse-to-delivery transitions",
      "Phase 2: Catalog & Cart — SKUs, filtering, guest cart merge",
      "Phase 3: Pricing & Inventory — Decimal money, atomic reservations, last-unit concurrency test",
      "Phase 4: Orders & Checkout — snapshots, explicit state machine, idempotent creation",
      "Phase 5: Payment Integration — sandbox, HMAC webhooks, dedup, refunds, reconciliation",
      "Phase 6: Fulfilment & Returns — split shipments, RMA inspection, partial refunds",
      "Phase 7: Production Readiness — correlation IDs, alerts, outbox, admin audit & recovery"
    ];

    let tab = "models";
    let cardIdx = 0;
    const checked = new Set();

    el.innerHTML = `
      <div class="lab-card">
        <div class="lab-btn-row wrap" style="margin-bottom:10px">
          <button class="lab-btn" data-tab="models">🧠 12 Mental Models</button>
          <button class="lab-btn" data-tab="mistakes">🚫 20 Classic Mistakes</button>
          <button class="lab-btn" data-tab="roadmap">🗺️ 7-Phase Roadmap</button>
        </div>
        <div id="m10-body"></div>
      </div>
    `;

    function render() {
      el.querySelectorAll("[data-tab]").forEach((b) => {
        b.classList.toggle("active-good", b.dataset.tab === tab);
        b.onclick = () => { tab = b.dataset.tab; sfx("click"); render(); };
      });
      const body = el.querySelector("#m10-body");

      if (tab === "models") {
        body.innerHTML = `
          <div class="mental-card">
            <div class="lab-badge">Mental Model ${cardIdx + 1} of 12</div>
            <div class="mental-text">${models[cardIdx]}</div>
            <div class="lab-btn-row" style="justify-content:center;margin-top:12px">
              <button class="lab-btn" id="m10-prev">← Prev</button>
              <button class="lab-btn primary" id="m10-next">Next Principle →</button>
            </div>
          </div>
        `;
        body.querySelector("#m10-prev").onclick = () => { cardIdx = (cardIdx + 11) % 12; sfx("cue"); render(); };
        body.querySelector("#m10-next").onclick = () => { cardIdx = (cardIdx + 1) % 12; sfx("cue"); render(); };
      } else if (tab === "mistakes") {
        body.innerHTML = `<div class="mistakes-grid">${mistakes.map((m, i) => `<div class="mistake-chip"><span>#${i + 1}</span> ${m}</div>`).join("")}</div>`;
      } else {
        body.innerHTML = `
          <div class="roadmap-list">
            ${phases
              .map(
                (p, i) => `
              <label class="roadmap-item ${checked.has(i) ? "done" : ""}">
                <input type="checkbox" data-p="${i}" ${checked.has(i) ? "checked" : ""} />
                <span>${p}</span>
              </label>`
              )
              .join("")}
          </div>
        `;
        body.querySelectorAll("input").forEach((inp) => {
          inp.onchange = () => {
            const k = Number(inp.dataset.p);
            if (inp.checked) { checked.add(k); sfx("success"); } else { checked.delete(k); sfx("click"); }
            render();
          };
        });
      }
    }
    render();
  }
};
