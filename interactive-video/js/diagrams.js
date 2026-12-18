// Animated SVG Architecture, Sequence, State & ER Diagrams
// Rendered directly on the Video Stage and in the Diagrams Drawer.

window.DIAGRAMS = {
  "domain-arch": {
    title: "High-Level Ecommerce Domain Architecture (Ch 1)",
    caption: "Even inside one modular monolith, keep domain ownership & boundary contracts explicit.",
    svg: `
      <svg viewBox="0 0 820 270" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#38bdf8"/>
          </marker>
          <marker id="arr-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#34d399"/>
          </marker>
          <marker id="arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#fbbf24"/>
          </marker>
        </defs>
        <!-- Flow Paths -->
        <path class="svg-flow" d="M 135 90 L 205 55" stroke="#38bdf8" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 135 120 L 205 120" stroke="#38bdf8" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 330 120 L 395 120" stroke="#38bdf8" marker-end="url(#arr-sky)"/>
        <path class="svg-flow" d="M 465 95 L 545 55" stroke="#34d399" marker-end="url(#arr-em)"/>
        <path class="svg-flow" d="M 520 120 L 545 120" stroke="#fbbf24" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 465 145 L 545 190" stroke="#f43f5e" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 675 120 L 705 120" stroke="#34d399" marker-end="url(#arr-em)"/>
        <path class="svg-flow" d="M 610 175 L 610 150" stroke="#f43f5e" marker-end="url(#arr-am)"/>
        <path class="svg-flow" d="M 755 150 L 755 190" stroke="#38bdf8" marker-end="url(#arr-sky)"/>

        <!-- Nodes -->
        <g class="svg-node"><rect x="18" y="82" width="118" height="68" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="77" y="112" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">Customer</text><text x="77" y="130" text-anchor="middle" fill="#94a3b8" font-size="10">Storefront / App</text></g>

        <g class="svg-node"><rect x="208" y="25" width="122" height="52" rx="10" fill="#0f172a" stroke="#a78bfa" stroke-width="1.5"/><text x="269" y="48" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">Catalog &amp; Search</text><text x="269" y="64" text-anchor="middle" fill="#94a3b8" font-size="9.5">Products · SKUs</text></g>

        <g class="svg-node"><rect x="208" y="94" width="122" height="52" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><text x="269" y="117" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">Cart &amp; Pricing</text><text x="269" y="133" text-anchor="middle" fill="#94a3b8" font-size="9.5">Promos · Tax · Quote</text></g>

        <g class="svg-node"><rect x="398" y="88" width="122" height="64" rx="10" fill="#132238" stroke="#38bdf8" stroke-width="2"/><text x="459" y="116" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="800">Checkout</text><text x="459" y="134" text-anchor="middle" fill="#94a3b8" font-size="9.5">Server Revalidation</text></g>

        <g class="svg-node"><rect x="548" y="24" width="126" height="52" rx="10" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/><text x="611" y="47" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Inventory</text><text x="611" y="63" text-anchor="middle" fill="#94a3b8" font-size="9.5">Locks · Reservations</text></g>

        <g class="svg-node"><rect x="548" y="94" width="126" height="52" rx="10" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/><text x="611" y="117" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Orders</text><text x="611" y="133" text-anchor="middle" fill="#94a3b8" font-size="9.5">Snapshots · States</text></g>

        <g class="svg-node"><rect x="548" y="176" width="126" height="56" rx="10" fill="#0f172a" stroke="#f43f5e" stroke-width="1.6"/><text x="611" y="200" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">Payments</text><text x="611" y="216" text-anchor="middle" fill="#94a3b8" font-size="9.5">Signed Webhooks</text></g>

        <g class="svg-node"><rect x="708" y="94" width="96" height="52" rx="10" fill="#0f172a" stroke="#2dd4bf" stroke-width="1.5"/><text x="756" y="117" text-anchor="middle" fill="#2dd4bf" font-size="11.5" font-weight="700">Shipping</text><text x="756" y="133" text-anchor="middle" fill="#94a3b8" font-size="9.5">Split Pkgs</text></g>

        <g class="svg-node"><rect x="708" y="192" width="96" height="52" rx="10" fill="#0f172a" stroke="#f472b6" stroke-width="1.5"/><text x="756" y="215" text-anchor="middle" fill="#f472b6" font-size="11.5" font-weight="700">Returns</text><text x="756" y="231" text-anchor="middle" fill="#94a3b8" font-size="9.5">RMA · Refund</text></g>

        <!-- Bottom Shared Bar -->
        <rect x="208" y="196" width="312" height="48" rx="10" fill="rgba(148,163,184,0.06)" stroke="rgba(148,163,184,0.28)" stroke-dasharray="4 4"/>
        <text x="364" y="217" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Cross-Cutting: Customer Auth · Admin Ops · Finance</text>
        <text x="364" y="233" text-anchor="middle" fill="#94a3b8" font-size="9.5">Audit Logs · Reconciliation · Observability · Outbox</text>
      </svg>
    `
  },

  "inventory-lock": {
    title: "Concurrent Stock Reservation Sequence (Ch 5)",
    caption: "PostgreSQL row-level locking serializes two buyers racing for Stock=1 so Buyer B cleanly receives 409 Conflict.",
    svg: `
      <svg viewBox="0 0 820 265" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Lifelines -->
        <line x1="95" y1="45" x2="95" y2="250" stroke="#334155" stroke-dasharray="4 4"/>
        <line x1="255" y1="45" x2="255" y2="250" stroke="#334155" stroke-dasharray="4 4"/>
        <line x1="470" y1="45" x2="470" y2="250" stroke="#34d399" stroke-dasharray="4 4"/>
        <line x1="705" y1="45" x2="705" y2="250" stroke="#fbbf24" stroke-dasharray="4 4"/>

        <!-- Headers -->
        <rect x="35" y="10" width="120" height="32" rx="8" fill="#0f172a" stroke="#38bdf8"/><text x="95" y="30" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">Buyer A + B</text>
        <rect x="190" y="10" width="130" height="32" rx="8" fill="#0f172a" stroke="#818cf8"/><text x="255" y="30" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">Checkout API</text>
        <rect x="392" y="10" width="156" height="32" rx="8" fill="#0f172a" stroke="#34d399"/><text x="470" y="30" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">PostgreSQL (SKU-1)</text>
        <rect x="632" y="10" width="146" height="32" rx="8" fill="#0f172a" stroke="#fbbf24"/><text x="705" y="30" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Expiry Worker</text>

        <!-- Lock highlight -->
        <rect x="462" y="74" width="16" height="72" rx="4" fill="rgba(52,211,153,0.35)" stroke="#34d399"/>

        <!-- Messages -->
        <path class="svg-flow" d="M 95 72 L 250 72" stroke="#38bdf8"/><text x="172" y="66" text-anchor="middle" fill="#cbd5e1" font-size="10.5">2× POST /orders (qty=1)</text>
        <path class="svg-flow" d="M 255 90 L 460 90" stroke="#34d399"/><text x="358" y="84" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">TXN A: SELECT ... FOR UPDATE (Lock ✓)</text>
        <path class="svg-flow" d="M 255 116 L 460 116" stroke="#fbbf24"/><text x="358" y="110" text-anchor="middle" fill="#fbbf24" font-size="10.5">TXN B: waits for row lock...</text>
        <path class="svg-flow" d="M 460 142 L 258 142" stroke="#34d399"/><text x="358" y="136" text-anchor="middle" fill="#34d399" font-size="10.5">TXN A commits reserved=1 (avail=0)</text>
        <path class="svg-flow" d="M 255 158 L 98 158" stroke="#34d399"/><text x="172" y="153" text-anchor="middle" fill="#34d399" font-size="10.5">A → 201 Reserved (15m TTL)</text>

        <path class="svg-flow" d="M 460 184 L 258 184" stroke="#fb7185"/><text x="358" y="178" text-anchor="middle" fill="#fb7185" font-size="10.5">TXN B wakes → reads available=0 → ROLLBACK</text>
        <path class="svg-flow" d="M 255 202 L 98 202" stroke="#fb7185"/><text x="172" y="197" text-anchor="middle" fill="#fb7185" font-size="10.5">B → 409 Out of Stock ✓</text>

        <path class="svg-flow" d="M 702 232 L 478 232" stroke="#fbbf24"/><text x="590" y="225" text-anchor="middle" fill="#fbbf24" font-size="10.5">If A unpaid after 15m → Release Reservation (+1)</text>
      </svg>
    `
  },

  "checkout-txn": {
    title: "Checkout DB Transaction Boundary Sequence (Ch 6)",
    caption: "Commit reservation, order snapshots & local PaymentAttempt BEFORE calling the external payment provider.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="210" y="64" width="310" height="106" rx="12" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-dasharray="5 4"/>
        <text x="365" y="82" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">SHORT ATOMIC DB TRANSACTION (NO NETWORK I/O!)</text>

        <line x1="90" y1="45" x2="90" y2="245" stroke="#334155" stroke-dasharray="4 4"/>
        <line x1="255" y1="45" x2="255" y2="245" stroke="#38bdf8" stroke-dasharray="4 4"/>
        <line x1="475" y1="45" x2="475" y2="245" stroke="#34d399" stroke-dasharray="4 4"/>
        <line x1="710" y1="45" x2="710" y2="245" stroke="#fb7185" stroke-dasharray="4 4"/>

        <rect x="35" y="10" width="110" height="32" rx="8" fill="#0f172a" stroke="#94a3b8"/><text x="90" y="30" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">Browser</text>
        <rect x="195" y="10" width="120" height="32" rx="8" fill="#0f172a" stroke="#38bdf8"/><text x="255" y="30" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Backend API</text>
        <rect x="415" y="10" width="120" height="32" rx="8" fill="#0f172a" stroke="#34d399"/><text x="475" y="30" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">PostgreSQL</text>
        <rect x="640" y="10" width="140" height="32" rx="8" fill="#0f172a" stroke="#fb7185"/><text x="710" y="30" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Payment Provider</text>

        <path class="svg-flow" d="M 92 60 L 250 60" stroke="#94a3b8"/><text x="172" y="54" text-anchor="middle" fill="#e2e8f0" font-size="10">POST /orders + Idem-Key</text>
        <path class="svg-flow" d="M 258 106 L 470 106" stroke="#34d399"/><text x="364" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10">1. Recalculate + Reserve Stock</text>
        <path class="svg-flow" d="M 258 130 L 470 130" stroke="#34d399"/><text x="364" y="124" text-anchor="middle" fill="#e2e8f0" font-size="10">2. Insert Order/Lines Snapshots + PaymentAttempt</text>
        <path class="svg-flow" d="M 470 156 L 258 156" stroke="#38bdf8"/><text x="364" y="150" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">3. COMMIT (Locks Released!)</text>

        <path class="svg-flow" d="M 258 194 L 705 194" stroke="#fb7185"/><text x="485" y="188" text-anchor="middle" fill="#fb7185" font-size="10.5">4. Create Payment Intent / Session (Outside TXN, Idempotent)</text>
        <path class="svg-flow" d="M 705 218 L 258 218" stroke="#fbbf24"/><text x="485" y="212" text-anchor="middle" fill="#fbbf24" font-size="10">5. Return provider_ref + redirect_url / client_secret</text>
        <path class="svg-flow" d="M 250 238 L 92 238" stroke="#34d399"/><text x="172" y="232" text-anchor="middle" fill="#34d399" font-size="10">201 Created + next_action</text>
      </svg>
    `
  },

  "payment-webhook": {
    title: "Safe Payment & Idempotent Webhook Flow (Ch 8)",
    caption: "Browser redirects are UX hints only. Signed webhooks + UNIQUE(provider_event_id) guarantee exactly-once confirmation.",
    svg: `
      <svg viewBox="0 0 820 265" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <line x1="85" y1="45" x2="85" y2="250" stroke="#334155" stroke-dasharray="4 4"/>
        <line x1="275" y1="45" x2="275" y2="250" stroke="#fb7185" stroke-dasharray="4 4"/>
        <line x1="510" y1="45" x2="510" y2="250" stroke="#38bdf8" stroke-dasharray="4 4"/>
        <line x1="720" y1="45" x2="720" y2="250" stroke="#34d399" stroke-dasharray="4 4"/>

        <rect x="30" y="10" width="110" height="32" rx="8" fill="#0f172a" stroke="#94a3b8"/><text x="85" y="30" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">Browser</text>
        <rect x="205" y="10" width="140" height="32" rx="8" fill="#0f172a" stroke="#fb7185"/><text x="275" y="30" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Payment Gateway</text>
        <rect x="435" y="10" width="150" height="32" rx="8" fill="#0f172a" stroke="#38bdf8"/><text x="510" y="30" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Webhook Handler</text>
        <rect x="655" y="10" width="130" height="32" rx="8" fill="#0f172a" stroke="#34d399"/><text x="720" y="30" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">DB + Outbox</text>

        <path class="svg-flow" d="M 272 72 L 90 72" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="180" y="66" text-anchor="middle" fill="#94a3b8" font-size="10">/payment/success (UX Hint ONLY!)</text>
        <path class="svg-flow" d="M 278 104 L 505 104" stroke="#fb7185"/><text x="392" y="98" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">POST Webhook #1 (evt_991 + HMAC)</text>
        <path class="svg-flow" d="M 514 132 L 716 132" stroke="#34d399"/><text x="615" y="126" text-anchor="middle" fill="#34d399" font-size="10">Verify Sig + Amount → INSERT evt_991</text>
        <path class="svg-flow" d="M 716 156 L 514 156" stroke="#34d399"/><text x="615" y="150" text-anchor="middle" fill="#34d399" font-size="10">Order=CONFIRMED + OutboxEvent ✓</text>

        <rect x="260" y="176" width="475" height="68" rx="10" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.4)"/>
        <path class="svg-flow" d="M 278 198 L 505 198" stroke="#fbbf24"/><text x="392" y="192" text-anchor="middle" fill="#fbbf24" font-size="10.5">Retry Duplicate Webhook (evt_991)</text>
        <path class="svg-flow" d="M 514 220 L 716 220" stroke="#38bdf8"/><text x="615" y="214" text-anchor="middle" fill="#38bdf8" font-size="10">UNIQUE(provider_event_id) → Hit!</text>
        <text x="498" y="236" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Returns 200 OK — Zero Duplicate Fulfilment or Stock Deduction</text>
      </svg>
    `
  },

  "rma-flow": {
    title: "Return, Warehouse Inspection & Conditional Restocking (Ch 10)",
    caption: "Never auto-restock returns on request—warehouse inspection gates whether stock returns to Available or Quarantine.",
    svg: `
      <svg viewBox="0 0 820 250" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <path class="svg-flow" d="M 155 125 L 210 125" stroke="#2dd4bf"/>
        <path class="svg-flow" d="M 355 125 L 410 125" stroke="#2dd4bf"/>
        <path class="svg-flow" d="M 520 96 L 575 62" stroke="#34d399"/>
        <path class="svg-flow" d="M 520 154 L 575 188" stroke="#fb7185"/>
        <path class="svg-flow" d="M 730 62 L 762 96" stroke="#38bdf8"/>
        <path class="svg-flow" d="M 730 188 L 762 154" stroke="#38bdf8"/>

        <rect x="18" y="92" width="138" height="66" rx="10" fill="#0f172a" stroke="#2dd4bf" stroke-width="1.6"/>
        <text x="87" y="120" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">1. RMA Request</text>
        <text x="87" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">Window &amp; Eligibility</text>

        <rect x="212" y="92" width="144" height="66" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="284" y="120" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">2. Pickup &amp; Receive</text>
        <text x="284" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">Carrier Return Label</text>

        <polygon points="470,68 532,125 470,182 408,125" fill="#132238" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="470" y="121" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">3. Inspect</text>
        <text x="470" y="136" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Condition?</text>

        <rect x="576" y="30" width="154" height="62" rx="10" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.6"/>
        <text x="653" y="56" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">SELLABLE</text>
        <text x="653" y="74" text-anchor="middle" fill="#cbd5e1" font-size="10">Movement: +qty Available</text>

        <rect x="576" y="158" width="154" height="62" rx="10" fill="rgba(251,113,133,0.12)" stroke="#fb7185" stroke-width="1.6"/>
        <text x="653" y="184" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">DAMAGED</text>
        <text x="653" y="202" text-anchor="middle" fill="#cbd5e1" font-size="10">Quarantine (0 Available)</text>

        <rect x="742" y="94" width="66" height="62" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="775" y="122" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Refund</text>
        <text x="775" y="138" text-anchor="middle" fill="#94a3b8" font-size="9.5">Audited</text>
      </svg>
    `
  },

  "outbox-seq": {
    title: "Dual-Write Bug vs Transactional Outbox (Ch 13–14)",
    caption: "Writing the Order and OutboxEvent in ONE SQL transaction eliminates lost events when processes crash.",
    svg: `
      <svg viewBox="0 0 820 260" class="arch-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Top Row: Dual Write Failure -->
        <rect x="18" y="16" width="784" height="104" rx="12" fill="rgba(251,113,133,0.07)" stroke="rgba(251,113,133,0.35)"/>
        <text x="36" y="38" fill="#fb7185" font-size="11.5" font-weight="800">❌ DUAL-WRITE BUG (NON-ATOMIC)</text>

        <rect x="42" y="52" width="145" height="52" rx="9" fill="#0f172a" stroke="#94a3b8"/><text x="114" y="76" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">App Service</text><text x="114" y="92" text-anchor="middle" fill="#94a3b8" font-size="9.5">place_order()</text>
        <path class="svg-flow" d="M 188 78 L 285 78" stroke="#34d399"/><text x="236" y="71" text-anchor="middle" fill="#34d399" font-size="9.5">1. SQL COMMIT</text>
        <rect x="288" y="52" width="150" height="52" rx="9" fill="#0f172a" stroke="#34d399"/><text x="363" y="76" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">PostgreSQL</text><text x="363" y="92" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Order #77 Saved</text>
        <line x1="440" y1="78" x2="575" y2="78" stroke="#fb7185" stroke-dasharray="4 4" stroke-width="2"/><text x="508" y="69" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">💥 CRASH! Lost</text>
        <rect x="578" y="52" width="196" height="52" rx="9" fill="#0f172a" stroke="#fb7185"/><text x="676" y="76" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">Celery / Broker</text><text x="676" y="92" text-anchor="middle" fill="#94a3b8" font-size="9.5">Never receives fulfilment job!</text>

        <!-- Bottom Row: Transactional Outbox -->
        <rect x="18" y="136" width="784" height="110" rx="12" fill="rgba(52,211,153,0.07)" stroke="rgba(52,211,153,0.4)"/>
        <text x="36" y="158" fill="#34d399" font-size="11.5" font-weight="800">✅ TRANSACTIONAL OUTBOX (ATOMIC &amp; CRASH-SAFE)</text>

        <rect x="42" y="172" width="145" height="56" rx="9" fill="#0f172a" stroke="#818cf8"/><text x="114" y="197" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700">App Service</text><text x="114" y="213" text-anchor="middle" fill="#94a3b8" font-size="9.5">1 Atomic TXN</text>
        <path class="svg-flow" d="M 188 200 L 245 200" stroke="#34d399"/>
        <rect x="248" y="172" width="218" height="56" rx="9" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/><text x="357" y="195" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">PostgreSQL (Same TXN)</text><text x="357" y="213" text-anchor="middle" fill="#e2e8f0" font-size="9.5">INSERT Order #77 + OutboxEvent</text>
        <path class="svg-flow" d="M 468 200 L 535 200" stroke="#fbbf24"/><text x="502" y="192" text-anchor="middle" fill="#fbbf24" font-size="9">SKIP LOCKED</text>
        <rect x="538" y="172" width="102" height="56" rx="9" fill="#0f172a" stroke="#fbbf24"/><text x="589" y="197" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Relay</text><text x="589" y="213" text-anchor="middle" fill="#94a3b8" font-size="9">Poller / CDC</text>
        <path class="svg-flow" d="M 642 200 L 680 200" stroke="#34d399"/>
        <rect x="682" y="172" width="102" height="56" rx="9" fill="#0f172a" stroke="#34d399"/><text x="733" y="197" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Celery ✓</text><text x="733" y="213" text-anchor="middle" fill="#94a3b8" font-size="9">Idempotent</text>
      </svg>
    `
  }
};
