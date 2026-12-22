// SVG Architecture, Sequence, State & Flow Diagrams
// Styled with semantic CSS variables so they render crisply in both light and dark themes.

window.DIAGRAMS = {
  "domain-arch": {
    title: "High-Level Ecommerce Domain Architecture (Ch 1)",
    caption: "Even inside one modular monolith, keep domain ownership & boundary contracts explicit.",
    svg: `
      <svg viewBox="0 0 820 270" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--slate-blue)"/>
          </marker>
          <marker id="arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--good)"/>
          </marker>
          <marker id="arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--warn)"/>
          </marker>
        </defs>
        <!-- Flow Paths -->
        <path class="svg-flow" d="M 135 90 L 205 55" stroke="var(--slate-blue)" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 135 120 L 205 120" stroke="var(--slate-blue)" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 330 120 L 395 120" stroke="var(--slate-blue)" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 465 95 L 545 55" stroke="var(--good)" marker-end="url(#arr-em)"/>
        <path class="svg-flow" d="M 520 120 L 545 120" stroke="var(--warn)" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 465 145 L 545 190" stroke="var(--danger)" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 675 120 L 705 120" stroke="var(--good)" marker-end="url(#arr-em)"/>
        <path class="svg-flow" d="M 610 175 L 610 150" stroke="var(--danger)" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 755 150 L 755 190" stroke="var(--slate-blue)" marker-end="url(#arr-sky)"/>

        <!-- Nodes -->
        <g class="svg-node"><rect x="18" y="82" width="118" height="68" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.5"/><text x="77" y="112" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="600">Customer</text><text x="77" y="130" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Storefront / App</text></g>

        <g class="svg-node"><rect x="208" y="25" width="122" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--plum)" stroke-width="1.4"/><text x="269" y="48" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="600">Catalog &amp; Search</text><text x="269" y="64" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Products · SKUs</text></g>

        <g class="svg-node"><rect x="208" y="94" width="122" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.4"/><text x="269" y="117" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="600">Cart &amp; Pricing</text><text x="269" y="133" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Promos · Tax · Quote</text></g>

        <g class="svg-node"><rect x="398" y="88" width="122" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/><text x="459" y="116" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">Checkout</text><text x="459" y="134" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Server Revalidation</text></g>

        <g class="svg-node"><rect x="548" y="24" width="126" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.4"/><text x="611" y="47" text-anchor="middle" fill="var(--good)" font-size="12" font-weight="600">Inventory</text><text x="611" y="63" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Locks · Reservations</text></g>

        <g class="svg-node"><rect x="548" y="94" width="126" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--warn)" stroke-width="1.6"/><text x="611" y="117" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="600">Orders</text><text x="611" y="133" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Snapshots · States</text></g>

        <g class="svg-node"><rect x="548" y="176" width="126" height="56" rx="8" fill="var(--svg-node-bg)" stroke="var(--danger)" stroke-width="1.5"/><text x="611" y="200" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="600">Payments</text><text x="611" y="216" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Signed Webhooks</text></g>

        <g class="svg-node"><rect x="708" y="94" width="96" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.4"/><text x="756" y="117" text-anchor="middle" fill="var(--good)" font-size="11.5" font-weight="600">Shipping</text><text x="756" y="133" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Split Pkgs</text></g>

        <g class="svg-node"><rect x="708" y="192" width="96" height="52" rx="8" fill="var(--svg-node-bg)" stroke="var(--plum)" stroke-width="1.4"/><text x="756" y="215" text-anchor="middle" fill="var(--plum)" font-size="11.5" font-weight="600">Returns</text><text x="756" y="231" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">RMA · Refund</text></g>

        <!-- Bottom Shared Bar -->
        <rect x="208" y="196" width="312" height="48" rx="8" fill="var(--svg-node-alt)" stroke="var(--svg-line)" stroke-dasharray="4 4"/>
        <text x="364" y="217" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">Cross-Cutting: Customer Auth · Admin Ops · Finance</text>
        <text x="364" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Audit Logs · Reconciliation · Observability · Outbox</text>
      </svg>
    `
  },

  "inventory-lock": {
    title: "Concurrent Stock Reservation Sequence (Ch 5)",
    caption: "PostgreSQL row-level locking serializes two buyers racing for Stock=1 so Buyer B cleanly receives 409 Conflict.",
    svg: `
      <svg viewBox="0 0 820 265" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Lifelines -->
        <line x1="95" y1="45" x2="95" y2="250" stroke="var(--svg-line)" stroke-dasharray="4 4"/>
        <line x1="255" y1="45" x2="255" y2="250" stroke="var(--svg-line)" stroke-dasharray="4 4"/>
        <line x1="470" y1="45" x2="470" y2="250" stroke="var(--good)" stroke-dasharray="4 4"/>
        <line x1="705" y1="45" x2="705" y2="250" stroke="var(--warn)" stroke-dasharray="4 4"/>

        <!-- Headers -->
        <rect x="35" y="10" width="120" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/><text x="95" y="30" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">Buyer A + B</text>
        <rect x="190" y="10" width="130" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--accent)"/><text x="255" y="30" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">Checkout API</text>
        <rect x="392" y="10" width="156" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/><text x="470" y="30" text-anchor="middle" fill="var(--good)" font-size="11.5" font-weight="600">PostgreSQL (SKU-1)</text>
        <rect x="632" y="10" width="146" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--warn)"/><text x="705" y="30" text-anchor="middle" fill="var(--warn)" font-size="11.5" font-weight="600">Expiry Worker</text>

        <!-- Lock highlight -->
        <rect x="462" y="74" width="16" height="72" rx="3" fill="var(--good-soft)" stroke="var(--good)"/>

        <!-- Messages -->
        <path class="svg-flow" d="M 95 72 L 250 72" stroke="var(--slate-blue)"/><text x="172" y="66" text-anchor="middle" fill="var(--svg-text)" font-size="10.5">2× POST /orders (qty=1)</text>
        <path class="svg-flow" d="M 255 90 L 460 90" stroke="var(--good)"/><text x="358" y="84" text-anchor="middle" fill="var(--good)" font-size="10.5" font-weight="600">TXN A: SELECT ... FOR UPDATE (Locked)</text>
        <path class="svg-flow" d="M 255 116 L 460 116" stroke="var(--warn)"/><text x="358" y="110" text-anchor="middle" fill="var(--warn)" font-size="10.5">TXN B: waits for row lock...</text>
        <path class="svg-flow" d="M 460 142 L 258 142" stroke="var(--good)"/><text x="358" y="136" text-anchor="middle" fill="var(--good)" font-size="10.5">TXN A commits reserved=1 (avail=0)</text>
        <path class="svg-flow" d="M 255 158 L 98 158" stroke="var(--good)"/><text x="172" y="153" text-anchor="middle" fill="var(--good)" font-size="10.5">A → 201 Reserved (15m TTL)</text>

        <path class="svg-flow" d="M 460 184 L 258 184" stroke="var(--danger)"/><text x="358" y="178" text-anchor="middle" fill="var(--danger)" font-size="10.5">TXN B wakes → reads available=0 → ROLLBACK</text>
        <path class="svg-flow" d="M 255 202 L 98 202" stroke="var(--danger)"/><text x="172" y="197" text-anchor="middle" fill="var(--danger)" font-size="10.5">B → 409 Out of Stock</text>

        <path class="svg-flow" d="M 702 232 L 478 232" stroke="var(--warn)"/><text x="590" y="225" text-anchor="middle" fill="var(--warn)" font-size="10.5">If A unpaid after 15m → Release Reservation (+1)</text>
      </svg>
    `
  },

  "checkout-txn": {
    title: "Checkout DB Transaction Boundary Sequence (Ch 6)",
    caption: "Commit reservation, order snapshots & local PaymentAttempt BEFORE calling the external payment provider.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="210" y="64" width="310" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-dasharray="5 4"/>
        <text x="365" y="82" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="700">SHORT ATOMIC DB TRANSACTION (NO NETWORK I/O)</text>

        <line x1="90" y1="45" x2="90" y2="245" stroke="var(--svg-line)" stroke-dasharray="4 4"/>
        <line x1="255" y1="45" x2="255" y2="245" stroke="var(--slate-blue)" stroke-dasharray="4 4"/>
        <line x1="475" y1="45" x2="475" y2="245" stroke="var(--good)" stroke-dasharray="4 4"/>
        <line x1="710" y1="45" x2="710" y2="245" stroke="var(--danger)" stroke-dasharray="4 4"/>

        <rect x="35" y="10" width="110" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-line)"/><text x="90" y="30" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">Browser</text>
        <rect x="195" y="10" width="120" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/><text x="255" y="30" text-anchor="middle" fill="var(--slate-blue)" font-size="11.5" font-weight="600">Backend API</text>
        <rect x="415" y="10" width="120" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/><text x="475" y="30" text-anchor="middle" fill="var(--good)" font-size="11.5" font-weight="600">PostgreSQL</text>
        <rect x="640" y="10" width="140" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--danger)"/><text x="710" y="30" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="600">Payment Provider</text>

        <path class="svg-flow" d="M 92 60 L 250 60" stroke="var(--svg-muted)"/><text x="172" y="54" text-anchor="middle" fill="var(--svg-text)" font-size="10">POST /orders + Idem-Key</text>
        <path class="svg-flow" d="M 258 106 L 470 106" stroke="var(--good)"/><text x="364" y="100" text-anchor="middle" fill="var(--svg-text)" font-size="10">1. Recalculate + Reserve Stock</text>
        <path class="svg-flow" d="M 258 130 L 470 130" stroke="var(--good)"/><text x="364" y="124" text-anchor="middle" fill="var(--svg-text)" font-size="10">2. Insert Order/Lines Snapshots + PaymentAttempt</text>
        <path class="svg-flow" d="M 470 156 L 258 156" stroke="var(--accent)"/><text x="364" y="150" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="600">3. COMMIT (Locks Released)</text>

        <path class="svg-flow" d="M 258 194 L 705 194" stroke="var(--danger)"/><text x="485" y="188" text-anchor="middle" fill="var(--danger)" font-size="10.5">4. Create Payment Intent / Session (Outside TXN, Idempotent)</text>
        <path class="svg-flow" d="M 705 218 L 258 218" stroke="var(--warn)"/><text x="485" y="212" text-anchor="middle" fill="var(--warn)" font-size="10">5. Return provider_ref + redirect_url / client_secret</text>
        <path class="svg-flow" d="M 250 238 L 92 238" stroke="var(--good)"/><text x="172" y="232" text-anchor="middle" fill="var(--good)" font-size="10">201 Created + next_action</text>
      </svg>
    `
  },

  "payment-webhook": {
    title: "Safe Payment & Idempotent Webhook Flow (Ch 8)",
    caption: "Browser redirects are UX hints only. Signed webhooks + UNIQUE(provider_event_id) guarantee exactly-once confirmation.",
    svg: `
      <svg viewBox="0 0 820 265" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <line x1="85" y1="45" x2="85" y2="250" stroke="var(--svg-line)" stroke-dasharray="4 4"/>
        <line x1="275" y1="45" x2="275" y2="250" stroke="var(--danger)" stroke-dasharray="4 4"/>
        <line x1="510" y1="45" x2="510" y2="250" stroke="var(--slate-blue)" stroke-dasharray="4 4"/>
        <line x1="720" y1="45" x2="720" y2="250" stroke="var(--good)" stroke-dasharray="4 4"/>

        <rect x="30" y="10" width="110" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-line)"/><text x="85" y="30" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">Browser</text>
        <rect x="205" y="10" width="140" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--danger)"/><text x="275" y="30" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="600">Payment Gateway</text>
        <rect x="435" y="10" width="150" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/><text x="510" y="30" text-anchor="middle" fill="var(--slate-blue)" font-size="11.5" font-weight="600">Webhook Handler</text>
        <rect x="655" y="10" width="130" height="32" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/><text x="720" y="30" text-anchor="middle" fill="var(--good)" font-size="11.5" font-weight="600">DB + Outbox</text>

        <path class="svg-flow" d="M 272 72 L 90 72" stroke="var(--svg-muted)" stroke-dasharray="4 3"/><text x="180" y="66" text-anchor="middle" fill="var(--svg-muted)" font-size="10">/payment/success (UX Hint Only)</text>
        <path class="svg-flow" d="M 278 104 L 505 104" stroke="var(--danger)"/><text x="392" y="98" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="600">POST Webhook #1 (evt_991 + HMAC)</text>
        <path class="svg-flow" d="M 514 132 L 716 132" stroke="var(--good)"/><text x="615" y="126" text-anchor="middle" fill="var(--good)" font-size="10">Verify Sig + Amount → INSERT evt_991</text>
        <path class="svg-flow" d="M 716 156 L 514 156" stroke="var(--good)"/><text x="615" y="150" text-anchor="middle" fill="var(--good)" font-size="10">Order=CONFIRMED + OutboxEvent</text>

        <rect x="260" y="176" width="475" height="68" rx="8" fill="var(--good-soft)" stroke="var(--good-border)"/>
        <path class="svg-flow" d="M 278 198 L 505 198" stroke="var(--warn)"/><text x="392" y="192" text-anchor="middle" fill="var(--warn)" font-size="10.5">Retry Duplicate Webhook (evt_991)</text>
        <path class="svg-flow" d="M 514 220 L 716 220" stroke="var(--slate-blue)"/><text x="615" y="214" text-anchor="middle" fill="var(--slate-blue)" font-size="10">UNIQUE(provider_event_id) → Hit</text>
        <text x="498" y="236" text-anchor="middle" fill="var(--good)" font-size="10.5" font-weight="600">Returns 200 OK — Zero Duplicate Fulfilment or Stock Deduction</text>
      </svg>
    `
  },

  "rma-flow": {
    title: "Return, Warehouse Inspection & Conditional Restocking (Ch 10)",
    caption: "Never auto-restock returns on request—warehouse inspection gates whether stock returns to Available or Quarantine.",
    svg: `
      <svg viewBox="0 0 820 250" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <path class="svg-flow" d="M 155 125 L 210 125" stroke="var(--good)"/>
        <path class="svg-flow" d="M 355 125 L 410 125" stroke="var(--slate-blue)"/>
        <path class="svg-flow" d="M 520 96 L 575 62" stroke="var(--good)"/>
        <path class="svg-flow" d="M 520 154 L 575 188" stroke="var(--danger)"/>
        <path class="svg-flow" d="M 730 62 L 762 96" stroke="var(--slate-blue)"/>
        <path class="svg-flow" d="M 730 188 L 762 154" stroke="var(--slate-blue)"/>

        <rect x="18" y="92" width="138" height="66" rx="8" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.4"/>
        <text x="87" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="600">1. RMA Request</text>
        <text x="87" y="138" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Window &amp; Eligibility</text>

        <rect x="212" y="92" width="144" height="66" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.4"/>
        <text x="284" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="600">2. Pickup &amp; Receive</text>
        <text x="284" y="138" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Carrier Return Label</text>

        <polygon points="470,68 532,125 470,182 408,125" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
        <text x="470" y="121" text-anchor="middle" fill="var(--warn)" font-size="11.5" font-weight="700">3. Inspect</text>
        <text x="470" y="136" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Condition?</text>

        <rect x="576" y="30" width="154" height="62" rx="8" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.4"/>
        <text x="653" y="56" text-anchor="middle" fill="var(--good)" font-size="12" font-weight="600">SELLABLE</text>
        <text x="653" y="74" text-anchor="middle" fill="var(--svg-text)" font-size="10">Movement: +qty Available</text>

        <rect x="576" y="158" width="154" height="62" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.4"/>
        <text x="653" y="184" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="600">DAMAGED</text>
        <text x="653" y="202" text-anchor="middle" fill="var(--svg-text)" font-size="10">Quarantine (0 Available)</text>

        <rect x="742" y="94" width="66" height="62" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.4"/>
        <text x="775" y="122" text-anchor="middle" fill="var(--slate-blue)" font-size="11" font-weight="600">Refund</text>
        <text x="775" y="138" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Audited</text>
      </svg>
    `
  },

  "outbox-seq": {
    title: "Dual-Write Bug vs Transactional Outbox (Ch 13–14)",
    caption: "Writing the Order and OutboxEvent in ONE SQL transaction eliminates lost events when processes crash.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Top Row: Dual Write Failure -->
        <rect x="18" y="16" width="784" height="104" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)"/>
        <text x="36" y="38" fill="var(--danger)" font-size="11" font-weight="700">DUAL-WRITE BUG (NON-ATOMIC)</text>

        <rect x="42" y="52" width="145" height="52" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-line)"/><text x="114" y="76" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">App Service</text><text x="114" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">place_order()</text>
        <path class="svg-flow" d="M 188 78 L 285 78" stroke="var(--good)"/><text x="236" y="71" text-anchor="middle" fill="var(--good)" font-size="9.5">1. SQL COMMIT</text>
        <rect x="288" y="52" width="150" height="52" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/><text x="363" y="76" text-anchor="middle" fill="var(--good)" font-size="11.5" font-weight="600">PostgreSQL</text><text x="363" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Order #77 Saved</text>
        <line x1="440" y1="78" x2="575" y2="78" stroke="var(--danger)" stroke-dasharray="4 4" stroke-width="1.8"/><text x="508" y="69" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="600">CRASH — Event Lost</text>
        <rect x="578" y="52" width="196" height="52" rx="7" fill="var(--svg-node-bg)" stroke="var(--danger)"/><text x="676" y="76" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="600">Celery / Broker</text><text x="676" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Never receives fulfilment job</text>

        <!-- Bottom Row: Transactional Outbox -->
        <rect x="18" y="136" width="784" height="110" rx="10" fill="var(--good-soft)" stroke="var(--good-border)"/>
        <text x="36" y="158" fill="var(--good)" font-size="11" font-weight="700">TRANSACTIONAL OUTBOX (ATOMIC &amp; CRASH-SAFE)</text>

        <rect x="42" y="172" width="145" height="56" rx="7" fill="var(--svg-node-bg)" stroke="var(--accent)"/><text x="114" y="197" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">App Service</text><text x="114" y="213" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">1 Atomic TXN</text>
        <path class="svg-flow" d="M 188 200 L 245 200" stroke="var(--good)"/>
        <rect x="248" y="172" width="218" height="56" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.6"/><text x="357" y="195" text-anchor="middle" fill="var(--good)" font-size="11" font-weight="600">PostgreSQL (Same TXN)</text><text x="357" y="213" text-anchor="middle" fill="var(--svg-text)" font-size="9.5">INSERT Order #77 + OutboxEvent</text>
        <path class="svg-flow" d="M 468 200 L 535 200" stroke="var(--warn)"/><text x="502" y="192" text-anchor="middle" fill="var(--warn)" font-size="9">SKIP LOCKED</text>
        <rect x="538" y="172" width="102" height="56" rx="7" fill="var(--svg-node-bg)" stroke="var(--warn)"/><text x="589" y="197" text-anchor="middle" fill="var(--warn)" font-size="11" font-weight="600">Relay</text><text x="589" y="213" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Poller / CDC</text>
        <path class="svg-flow" d="M 642 200 L 680 200" stroke="var(--good)"/>
        <rect x="682" y="172" width="102" height="56" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/><text x="733" y="197" text-anchor="middle" fill="var(--good)" font-size="11" font-weight="600">Celery</text><text x="733" y="213" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Idempotent</text>
      </svg>
    `
  },

  "deadlock-order": {
    title: "Multi-SKU Cart Deadlock vs Canonical Lock Ordering (Ch 5)",
    caption: "Sorting cart SKUs by (sku_id, warehouse_id) before SELECT FOR UPDATE eliminates circular lock waits.",
    svg: `
      <svg viewBox="0 0 820 265" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Top Row: Deadlock -->
        <rect x="18" y="14" width="784" height="110" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)"/>
        <text x="36" y="35" fill="var(--danger)" font-size="11" font-weight="700">UNSORTED CART LOCKS → POSTGRESQL DEADLOCK (40P01)</text>

        <rect x="38" y="50" width="142" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/>
        <text x="109" y="73" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">TXN A [SKU-1, 2]</text>
        <text x="109" y="91" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Locks SKU-1 first</text>

        <rect x="275" y="46" width="118" height="30" rx="6" fill="var(--svg-node-bg)" stroke="var(--good)"/>
        <text x="334" y="65" text-anchor="middle" fill="var(--good)" font-size="10.5" font-weight="600">Row: SKU-1 (A)</text>

        <rect x="275" y="84" width="118" height="30" rx="6" fill="var(--svg-node-bg)" stroke="var(--warn)"/>
        <text x="334" y="103" text-anchor="middle" fill="var(--warn)" font-size="10.5" font-weight="600">Row: SKU-2 (B)</text>

        <rect x="490" y="50" width="142" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--plum)"/>
        <text x="561" y="73" text-anchor="middle" fill="var(--svg-text)" font-size="11.5" font-weight="600">TXN B [SKU-2, 1]</text>
        <text x="561" y="91" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Locks SKU-2 first</text>

        <path class="svg-flow" d="M 182 66 L 272 60" stroke="var(--good)"/>
        <path class="svg-flow" d="M 182 88 L 272 98" stroke="var(--danger)" stroke-dasharray="4 3"/>
        <path class="svg-flow" d="M 488 94 L 396 98" stroke="var(--warn)"/>
        <path class="svg-flow" d="M 488 68 L 396 60" stroke="var(--danger)" stroke-dasharray="4 3"/>

        <rect x="652" y="50" width="134" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--danger)" stroke-width="1.6"/>
        <text x="719" y="74" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">CYCLE WAIT</text>
        <text x="719" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">DB aborts 1 txn</text>

        <!-- Bottom Row: Canonical Ordering -->
        <rect x="18" y="138" width="784" height="112" rx="10" fill="var(--good-soft)" stroke="var(--good-border)"/>
        <text x="36" y="159" fill="var(--good)" font-size="11" font-weight="700">CANONICAL ORDER: ORDER BY (sku_id, warehouse_id) ASC → ZERO DEADLOCKS</text>

        <rect x="38" y="174" width="150" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--accent)"/>
        <text x="113" y="197" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="600">Both Sort First</text>
        <text x="113" y="215" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">A &amp; B → [SKU-1, SKU-2]</text>

        <path class="svg-flow" d="M 190 203 L 246 203" stroke="var(--good)"/>

        <rect x="248" y="174" width="160" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.5"/>
        <text x="328" y="197" text-anchor="middle" fill="var(--good)" font-size="11" font-weight="600">1. A Locks SKU-1</text>
        <text x="328" y="215" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">B waits cleanly on SKU-1</text>

        <path class="svg-flow" d="M 410 203 L 456 203" stroke="var(--good)"/>

        <rect x="458" y="174" width="154" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--good)"/>
        <text x="535" y="197" text-anchor="middle" fill="var(--good)" font-size="11" font-weight="600">2. A Locks SKU-2</text>
        <text x="535" y="215" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Commits &amp; releases both</text>

        <path class="svg-flow" d="M 614 203 L 650 203" stroke="var(--slate-blue)"/>

        <rect x="652" y="174" width="134" height="58" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/>
        <text x="719" y="197" text-anchor="middle" fill="var(--slate-blue)" font-size="11" font-weight="600">3. B Proceeds</text>
        <text x="719" y="215" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">No circular wait!</text>
      </svg>
    `
  },

  "reconciliation-3way": {
    title: "3-Way Payment & Settlement Reconciliation (Ch 8)",
    caption: "Nightly jobs match Internal Ledger ↔ Gateway Transactions ↔ Bank Payouts to surface silent financial drift.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Three Sources -->
        <rect x="24" y="22" width="220" height="72" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.5"/>
        <text x="134" y="49" text-anchor="middle" fill="var(--slate-blue)" font-size="12" font-weight="700">1. Internal SQL Ledger</text>
        <text x="134" y="68" text-anchor="middle" fill="var(--svg-muted)" font-size="10">PaymentAttempt · Refund rows</text>
        <text x="134" y="83" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Expected gross &amp; order links</text>

        <rect x="300" y="22" width="220" height="72" rx="8" fill="var(--svg-node-bg)" stroke="var(--warn)" stroke-width="1.5"/>
        <text x="410" y="49" text-anchor="middle" fill="var(--warn)" font-size="12" font-weight="700">2. Gateway Txn Report</text>
        <text x="410" y="68" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Captures · Fees · Chargebacks</text>
        <text x="410" y="83" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Provider source of truth</text>

        <rect x="576" y="22" width="220" height="72" rx="8" fill="var(--svg-node-bg)" stroke="var(--good)" stroke-width="1.5"/>
        <text x="686" y="49" text-anchor="middle" fill="var(--good)" font-size="12" font-weight="700">3. Bank Settlement</text>
        <text x="686" y="68" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Net payout deposited (T+2)</text>
        <text x="686" y="83" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">Gross − Fees − Refunds − Disputes</text>

        <path class="svg-flow" d="M 246 58 L 298 58" stroke="var(--slate-blue)"/>
        <path class="svg-flow" d="M 522 58 L 574 58" stroke="var(--warn)"/>
        <path class="svg-flow" d="M 134 96 L 340 144" stroke="var(--slate-blue)"/>
        <path class="svg-flow" d="M 410 96 L 410 140" stroke="var(--warn)"/>
        <path class="svg-flow" d="M 686 96 L 480 144" stroke="var(--good)"/>

        <!-- Reconciliation Engine -->
        <rect x="240" y="142" width="340" height="36" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="410" y="164" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">Scheduled Reconciliation Worker (Match by provider_ref)</text>

        <!-- 4 Exception Buckets -->
        <rect x="24" y="196" width="182" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)"/>
        <text x="115" y="216" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="600">Missed Webhook</text>
        <text x="115" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">Captured at gateway, PENDING in DB</text>

        <rect x="220" y="196" width="182" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)"/>
        <text x="311" y="216" text-anchor="middle" fill="var(--warn)" font-size="10.5" font-weight="600">Manual Gateway Refund</text>
        <text x="311" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">Refunded in dashboard, not in app</text>

        <rect x="416" y="196" width="182" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)"/>
        <text x="507" y="216" text-anchor="middle" fill="var(--warn)" font-size="10.5" font-weight="600">Fee / FX Mismatch</text>
        <text x="507" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">Net payout differs from expected</text>

        <rect x="612" y="196" width="184" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)"/>
        <text x="704" y="216" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="600">Silent Chargeback</text>
        <text x="704" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">Bank pulled funds + dispute fee</text>
      </svg>
    `
  },

  "idempotency-flow": {
    title: "HTTP Idempotency-Key Request Lifecycle (Ch 15)",
    caption: "UNIQUE(user_id, key) + request hash + in-flight status prevent duplicate orders across double-clicks & retries.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Client Request -->
        <rect x="18" y="92" width="150" height="74" rx="8" fill="var(--svg-node-bg)" stroke="var(--slate-blue)" stroke-width="1.5"/>
        <text x="93" y="118" text-anchor="middle" fill="var(--slate-blue)" font-size="11.5" font-weight="700">POST /orders</text>
        <text x="93" y="136" text-anchor="middle" fill="var(--svg-text)" font-size="9.5">Idempotency-Key: k1</text>
        <text x="93" y="152" text-anchor="middle" fill="var(--svg-muted)" font-size="9">SHA-256(payload)</text>

        <path class="svg-flow" d="M 170 129 L 216 129" stroke="var(--slate-blue)"/>

        <!-- DB Gate -->
        <rect x="218" y="76" width="174" height="106" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="305" y="102" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700">INSERT Idempotency</text>
        <text x="305" y="121" text-anchor="middle" fill="var(--svg-text)" font-size="9.8">UNIQUE(user_id, key)</text>
        <text x="305" y="140" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">Stores hash + status +</text>
        <text x="305" y="156" text-anchor="middle" fill="var(--svg-muted)" font-size="9.2">cached response JSON</text>

        <!-- 4 Branches -->
        <path class="svg-flow" d="M 394 94 L 468 42" stroke="var(--good)"/>
        <path class="svg-flow" d="M 394 116 L 468 102" stroke="var(--slate-blue)"/>
        <path class="svg-flow" d="M 394 142 L 468 162" stroke="var(--warn)"/>
        <path class="svg-flow" d="M 394 166 L 468 222" stroke="var(--danger)"/>

        <rect x="470" y="18" width="332" height="48" rx="7" fill="var(--good-soft)" stroke="var(--good)"/>
        <text x="484" y="38" fill="var(--good)" font-size="11" font-weight="700">1. New Key → INSERT IN_PROGRESS</text>
        <text x="484" y="54" fill="var(--svg-text)" font-size="9.5">Create Order, save response, mark COMPLETED → 201</text>

        <rect x="470" y="78" width="332" height="48" rx="7" fill="var(--svg-node-bg)" stroke="var(--slate-blue)"/>
        <text x="484" y="98" fill="var(--slate-blue)" font-size="11" font-weight="700">2. Exists (COMPLETED + Same Hash)</text>
        <text x="484" y="114" fill="var(--svg-text)" font-size="9.5">Safe retry: replay stored 201 Order without re-running</text>

        <rect x="470" y="138" width="332" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)"/>
        <text x="484" y="158" fill="var(--warn)" font-size="11" font-weight="700">3. Exists (IN_PROGRESS — Double-Click!)</text>
        <text x="484" y="174" fill="var(--svg-text)" font-size="9.5">Return 409 Conflict (Retry-After) — never run twice</text>

        <rect x="470" y="198" width="332" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)"/>
        <text x="484" y="218" fill="var(--danger)" font-size="11" font-weight="700">4. Exists (Different Payload Hash)</text>
        <text x="484" y="234" fill="var(--svg-text)" font-size="9.5">Reject 422 Unprocessable — client reused key wrongly</text>
      </svg>
    `
  }
};

