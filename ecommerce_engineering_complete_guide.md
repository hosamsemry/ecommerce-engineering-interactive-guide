# Ecommerce Engineering: A Complete Guide for Backend and Software Engineers

> A practical domain and engineering reference for moving into ecommerce
> development. It is written with a backend engineer's perspective and
> uses Django, Django REST Framework, PostgreSQL/SQL Server, Redis,
> Celery, and payment-provider integrations as familiar examples. The
> concepts apply regardless of language or framework.

------------------------------------------------------------------------

## 1. What ecommerce software actually does

An ecommerce platform is not simply a product catalogue plus a checkout
page. It coordinates several business processes that must agree:

1.  A customer discovers a product and sees an accurate price and
    availability.
2.  The customer selects variants, quantities, delivery options, and
    possibly discounts.
3.  The system calculates the amount due.
4.  Inventory is reserved or otherwise protected from overselling.
5.  A payment is initiated and its final outcome is established.
6.  An order is confirmed and fulfilled.
7.  The order is shipped, delivered, cancelled, returned, or partially
    refunded.
8.  The business records the financial and inventory consequences.

The hard engineering problems are at the boundaries between these steps:
concurrent purchases, duplicate requests, payment callbacks arriving
late, external services timing out, partial failures, and changes to an
order after it has been placed.

### The main domains

  -----------------------------------------------------------------------
  Domain                              What it owns
  ----------------------------------- -----------------------------------
  Catalog                             Products, categories, attributes,
                                      variants, images

  Pricing                             Base prices, sale prices, price
                                      lists, currencies

  Inventory                           Stock, reservations, warehouses,
                                      stock movements

  Cart                                A customer's temporary purchase
                                      selection

  Checkout                            Address, shipping, discounts, final
                                      quote

  Orders                              The commercial record of what the
                                      customer agreed to buy

  Payments                            Payment attempts, provider
                                      references, refunds, reconciliation

  Promotions                          Coupons, campaigns, rules, usage
                                      limits

  Shipping/Fulfilment                 Packages, carriers, labels,
                                      tracking, delivery

  Returns                             Return requests, inspection,
                                      restocking, refunds

  Customer                            Accounts, addresses, preferences,
                                      guest checkout

  Admin/Operations                    Product management, order handling,
                                      support, reporting

  Finance                             Tax, fees, settlement,
                                      reconciliation, accounting exports
  -----------------------------------------------------------------------

A small store may implement these as Django apps in one monolith. They
are still separate domains even if they share one database and
deployment.

### High-level domain architecture

```mermaid
flowchart LR
    C["Customer / Storefront"] --> CAT["Catalog & Search"]
    C --> CART["Cart"]
    CART --> CHK["Checkout Orchestrator"]
    CHK --> PRC["Pricing & Promotions"]
    CHK --> INV["Inventory & Reservations"]
    CHK --> ORD["Orders (Agreement Record)"]
    CHK --> PAY["Payments & Webhooks"]
    PAY -->|"Signed Webhook"| ORD
    ORD --> SHP["Shipping & Fulfilment"]
    SHP --> RET["Returns & RMA"]
    RET --> INV
    RET --> PAY
    ORD --> FIN["Finance & Reconciliation"]
    PAY --> FIN
    ADM["Admin / Support Ops"] --> ORD
    ADM --> INV
    ADM --> PAY
```

------------------------------------------------------------------------

## 2. Learn the business vocabulary first

These terms appear in requirements, tickets, database schemas, and
conversations with product and operations teams.

### Catalog vocabulary

-   **Product:** The commercial item presented to a customer.
-   **SKU (Stock Keeping Unit):** An identifier for a sellable stock
    item. Usually each variant has its own SKU.
-   **Variant:** A purchasable version of a product, such as size M /
    black. It may have its own SKU, price, barcode, and inventory.
-   **Attribute:** A property such as material, brand, colour, or screen
    size.
-   **Category:** A navigational grouping. Products can belong to more
    than one category.
-   **Bundle/Kit:** Multiple items sold as one offer. Inventory may need
    to be deducted from component SKUs.
-   **Configurable product:** A product whose customer-selected options
    determine the final sellable configuration.
-   **Digital product:** An item delivered electronically rather than
    shipped.
-   **Backorder:** An order accepted when stock is not currently
    available, with fulfilment expected later.
-   **Preorder:** An order accepted before the product is generally
    available.

Do not assume that `Product` and `SKU` are interchangeable. A product
can have many variants, while inventory normally belongs to the specific
sellable SKU.

### Order and fulfilment vocabulary

-   **Cart:** Mutable selection before purchase.
-   **Checkout:** The process of validating and committing a purchase.
-   **Order:** A durable record of the customer's purchase agreement.
-   **Order line:** A snapshot of one purchased item, including quantity
    and the agreed unit price.
-   **Fulfilment:** The process of preparing and dispatching order
    items.
-   **Shipment:** A package or consignment sent through a carrier.
-   **Split shipment:** One order dispatched in multiple packages or
    from multiple warehouses.
-   **Partial fulfilment:** Some, but not all, order lines or quantities
    have been shipped.
-   **RMA:** Return Merchandise Authorization; a controlled return
    workflow.
-   **Refund:** Money returned to the customer. It is not the same as
    cancelling an order.
-   **Exchange:** A return followed by a replacement purchase or
    fulfilment operation.

### Commercial vocabulary

-   **Gross merchandise value (GMV):** The total value of merchandise
    sold over a period, according to the business's definition. It is
    not necessarily revenue or cash collected.
-   **Discount:** A reduction in the price charged.
-   **Promotion:** A rule or campaign that grants a discount or benefit.
-   **Tax:** An amount collected or accounted for under applicable tax
    rules.
-   **Shipping fee:** The amount charged for delivery.
-   **Payment fee:** A charge taken by a payment provider or financial
    institution.
-   **Settlement:** The movement of collected funds from a payment
    provider to the merchant.
-   **Reconciliation:** Comparing internal transactions with provider,
    bank, or accounting records.
-   **Chargeback:** A cardholder disputes a payment through their bank
    and the payment may be reversed.

------------------------------------------------------------------------

## 3. Product catalogue design

### Product versus variant

A robust catalogue commonly has:

-   `Product`: title, description, brand, category relationships,
    status, SEO fields.
-   `ProductVariant` or `SKU`: product reference, SKU code, options,
    barcode, weight, dimensions, active status.
-   `ProductAttribute`: reusable attribute definitions.
-   `VariantOption`: values such as `size=M` and `colour=black`.
-   `ProductImage`: image, ordering, alt text, and possibly variant
    association.

Example:

A product called "Classic T-Shirt" has variants:

  SKU            Size   Colour
  -------------- ------ --------
  TSHIRT-BLK-S   S      Black
  TSHIRT-BLK-M   M      Black
  TSHIRT-WHT-M   M      White

The customer may browse one product page, but the selected variant
determines the SKU, price, and stock check.

### Catalogue decisions to clarify

-   Can a product have multiple categories?
-   Are variants mandatory or optional?
-   Can variants have different prices, weights, or images?
-   Can a product be visible while unavailable?
-   Are products scheduled to become available?
-   Are digital products supported?
-   Are bundles supported, and how is component stock handled?
-   Are product attributes fixed columns, flexible attributes, or a
    hybrid?
-   Is product search database-based or powered by a search engine?

### Flexible attributes: do not over-generalize

An entity-attribute-value (EAV) design can support arbitrary attributes,
but it makes filtering, validation, indexing, and reporting more
complicated. Prefer ordinary typed columns for important, frequently
queried fields. Use a flexible attribute model where the business
genuinely needs category-specific properties.

### Product lifecycle

A product may be `draft`, `active`, `archived`, or `discontinued`. Avoid
treating deletion as the normal way to remove products: historical
orders must continue to display what was purchased.

------------------------------------------------------------------------

## 4. Pricing, discounts, and totals

Pricing is a business rule engine, not just `quantity * price`.

A common calculation is:

``` text
subtotal
- item discounts
- order-level discounts
+ shipping
+ taxes
+ additional fees
= amount due
```

The actual order of operations depends on local law and business rules.
For example, tax may be calculated before or after certain discounts. Do
not assume one universal formula.

### Important pricing concepts

-   **List price:** Displayed reference or regular price.
-   **Sale price:** A temporary or current selling price.
-   **Price list:** Prices for a customer group, market, channel, or
    currency.
-   **Tiered pricing:** Unit price changes at quantity thresholds.
-   **Customer-specific pricing:** Negotiated or account-based prices.
-   **Tax-inclusive pricing:** Displayed price already includes tax.
-   **Tax-exclusive pricing:** Tax is added at checkout.
-   **Rounding:** Currency calculations must follow defined precision
    and rounding rules.

### Money representation

Never use binary floating-point types for money. Use:

-   Decimal values with a defined precision, or
-   Integer minor units (for example, piasters/cents) plus an explicit
    currency.

Always store the currency with the amount. `100` without a currency is
ambiguous.

For a Django application, use `DecimalField` with deliberate
`max_digits` and `decimal_places`, or store integer minor units if that
is the established system convention. Do not convert to `float` during
calculations.

### Discounts and promotion rules

A promotion may depend on:

-   Coupon code
-   Start/end date
-   Customer segment
-   First order status
-   Product, SKU, or category
-   Minimum spend
-   Minimum quantity
-   Payment method
-   Shipping method
-   Usage per customer
-   Global redemption limit
-   Combination with other promotions

Clarify whether discounts can stack. Define priority and conflict rules.
A coupon should be validated on the server; never trust a discount
amount sent by the browser.

### Snapshot the agreed price

At order creation, save the commercial values used at that time:

-   Product/variant name or a suitable historical snapshot
-   SKU
-   Unit price
-   Quantity
-   Discount allocation
-   Tax rate and tax amount, where applicable
-   Currency
-   Line total

Do not calculate an old order using today's product price. Product data
and prices can change after purchase.

------------------------------------------------------------------------

## 5. Inventory and stock correctness

Inventory is one of the most important ecommerce engineering domains
because concurrent checkouts can oversell stock.

### Basic stock model

At a minimum, distinguish:

-   **On hand:** Physical quantity recorded at a location.
-   **Reserved:** Quantity temporarily allocated to active orders.
-   **Available:** Quantity that can be sold now.

A simple formula is:

``` text
available = on_hand - reserved
```

Real systems may also account for damaged, quarantined, incoming,
safety-stock, or allocated quantities.

### Stock movements

A stock balance alone does not explain how it reached its current value.
Maintain an auditable movement ledger where appropriate:

-   Purchase receipt: `+10`
-   Sale/fulfilment: `-2`
-   Customer return accepted into sellable stock: `+1`
-   Damage adjustment: `-1`
-   Manual correction: `+/- quantity`

A movement should record SKU, location, quantity delta, reason,
reference (order, return, receipt), timestamp, and actor/system source.

### Prevent overselling

Imagine stock is 1 and two customers try to buy it at the same time.
Both requests must not independently read `available=1` and then both
reserve it.

Possible approaches:

1.  **Atomic conditional update:** Update stock only where available
    quantity is sufficient, then check affected row count.
2.  **Row-level locking:** Use a database transaction and
    `SELECT ... FOR UPDATE` on the inventory row.
3.  **Reservation table:** Create a reservation with expiry and enforce
    the stock constraint transactionally.
4.  **Atomic inventory service:** Centralize all stock-changing
    operations behind one well-defined operation.

In PostgreSQL or SQL Server, use database transactions and concurrency
controls. Redis locks can help coordinate certain workflows, but Redis
should not casually replace database correctness for inventory that is
persisted in SQL. A distributed lock needs careful expiry, ownership,
failure, and fencing-token design.

### Reservations and expiry

A common flow:

1.  Customer begins checkout.
2.  System reserves stock for a limited period.
3.  Payment is attempted.
4.  On confirmed payment, reservation becomes committed/deducted
    according to the stock model.
5.  On failure or expiry, reservation is released.
6.  A background job finds expired reservations.

The exact point at which on-hand stock is decremented varies by
architecture. What matters is that the state transitions are explicit,
atomic, auditable, and consistent.

### Concurrent stock reservation sequence

```mermaid
sequenceDiagram
    autonumber
    participant A as Buyer A
    participant B as Buyer B
    participant API as Checkout Service
    participant DB as PostgreSQL (inventory_balance)
    participant W as Expiry Worker (Celery)

    Note over DB: SKU-1: on_hand=1, reserved=0 (available=1)
    par Simultaneous checkouts
        A->>API: POST /orders (qty=1)
        B->>API: POST /orders (qty=1)
    end
    API->>DB: TXN A: SELECT ... FOR UPDATE (acquires row lock)
    API->>DB: TXN B: SELECT ... FOR UPDATE (blocks waiting for lock)
    DB-->>API: TXN A reads available=1 -> reserved=1, insert Reservation(TTL=15m)
    API->>DB: TXN A COMMIT (releases row lock)
    API-->>A: 201 Order Pending Payment (stock reserved)
    DB-->>API: TXN B now reads available=0
    API->>DB: TXN B ROLLBACK
    API-->>B: 409 Conflict (Out of Stock)
    Note over W,DB: If Buyer A never pays within 15m
    W->>DB: Sweep expired reservations -> reserved=0, status=EXPIRED
```

### Multiple warehouses

Inventory may be tracked per SKU and warehouse. Then the system must
decide:

-   Which warehouse fulfils an order?
-   Can an order be split across warehouses?
-   Is stock transferable?
-   Is stock reserved at checkout or allocation time?
-   What happens if a warehouse cannot fulfil after accepting an order?

Do not model one global `product.stock` field if the business has
multiple locations or expects to grow into them.

------------------------------------------------------------------------

## 6. Cart and checkout

### Cart behaviour

A cart may belong to an authenticated customer or an anonymous session.
Guest carts can later be merged into a customer's cart after login.

Clarify:

-   Does the cart persist across devices?
-   What happens when a product becomes inactive?
-   What happens when price or stock changes?
-   Can the same SKU appear in multiple lines?
-   Are carts abandoned and later recovered?
-   Can a cart contain items from different sellers or warehouses?

The cart is not an authoritative order. Its contents are mutable and
must be revalidated.

### Checkout responsibilities

Checkout should validate all important facts again:

-   Product and SKU still active
-   Quantity valid
-   Current price and promotion eligibility
-   Stock available or reservation created
-   Shipping address valid for the selected method
-   Shipping service available for destination
-   Tax and fees calculated correctly
-   Currency and payment method supported
-   Final amount calculated on the server

Return a clear price breakdown to the client. The client can display a
quote, but the backend owns the calculation.

### A useful checkout design

Treat checkout as a server-side operation that creates a durable order
or checkout record from validated data. Avoid trusting a client-provided
total.

A robust sequence could be:

1.  Receive checkout request with cart, address, coupon, and chosen
    delivery/payment methods.
2.  Validate request and customer permissions.
3.  Recalculate prices and discounts.
4.  Calculate shipping and tax.
5.  Reserve inventory within a transaction.
6.  Create order and order lines with price snapshots.
7.  Create a payment attempt.
8.  Commit the database transaction.
9.  Initiate payment with the provider, or return the next action
    required by the payment integration.
10. Process the provider's asynchronous result separately.

The exact transaction boundaries depend on whether the payment provider
call is synchronous and on the provider's API. Do not keep a database
transaction open while waiting on a slow external network call unless
there is a compelling, carefully designed reason.

### Checkout transaction boundary sequence

```mermaid
sequenceDiagram
    autonumber
    participant U as Customer Browser
    participant API as Backend API
    participant DB as PostgreSQL
    participant PG as Payment Provider

    U->>API: POST /api/orders/ (Idempotency-Key, cart, address, coupon)
    API->>API: Authenticate & validate ownership
    rect rgba(56, 189, 248, 0.12)
        Note over API,DB: Short Atomic DB Transaction (No external network calls!)
        API->>DB: Recompute prices, discounts, tax & shipping
        API->>DB: Reserve inventory (row lock / conditional update)
        API->>DB: Create Order + OrderLines (price & address snapshots)
        API->>DB: Create PaymentAttempt (status=INITIATED)
        API->>DB: COMMIT
    end
    API->>PG: Create payment session / intent (Idempotency-Key)
    PG-->>API: provider_reference + redirect_url / client_secret
    API->>DB: Save provider_reference on PaymentAttempt
    API-->>U: 201 Created + payment next_action
```

------------------------------------------------------------------------

## 7. Order management and state machines

An order is a long-lived business record. It should not be represented
by one vague boolean such as `is_paid`.

### Example order lifecycle

``` text
PENDING_PAYMENT
    ├── payment confirmed ──> CONFIRMED
    ├── payment failed ─────> PAYMENT_FAILED
    └── customer/system cancel -> CANCELLED

CONFIRMED
    ├── preparation starts -> PROCESSING
    └── cancellation approved -> CANCELLED

PROCESSING
    ├── dispatched -> SHIPPED
    └── cancellation approved -> CANCELLED

SHIPPED
    ├── delivered -> DELIVERED
    └── delivery exception -> DELIVERY_FAILED / exception state
```

This is illustrative, not a universal workflow. Some businesses allow
cash on delivery, partial shipments, backorders, or cancellation after
dispatch.

```mermaid
stateDiagram-v2
    [*] --> PENDING_PAYMENT
    PENDING_PAYMENT --> CONFIRMED: payment captured (verified webhook)
    PENDING_PAYMENT --> PAYMENT_FAILED: provider declined / expired
    PENDING_PAYMENT --> CANCELLED: customer or system cancel
    CONFIRMED --> PROCESSING: warehouse begins pick/pack
    CONFIRMED --> CANCELLED: cancellation approved
    PROCESSING --> SHIPPED: carrier handoff
    PROCESSING --> CANCELLED: cancellation approved before dispatch
    SHIPPED --> DELIVERED: carrier delivery confirmed
    SHIPPED --> DELIVERY_FAILED: delivery exception / NDR
    DELIVERY_FAILED --> SHIPPED: re-attempt delivery
    DELIVERY_FAILED --> CANCELLED: returned to origin
    DELIVERED --> [*]
    CANCELLED --> [*]
    PAYMENT_FAILED --> [*]
```

### Separate state dimensions

Avoid combining unrelated concepts into one status field. For example:

-   Order status: confirmed, processing, shipped, delivered, cancelled.
-   Payment status: pending, authorized, captured, failed, partially
    refunded, refunded.
-   Fulfilment status: unfulfilled, partially fulfilled, fulfilled.
-   Return status: requested, approved, received, inspected, rejected,
    completed.

A paid order can still be unfulfilled. A delivered order can later have
a return. A cancelled order may still need a refund.

### Enforce valid transitions

Do not allow arbitrary status updates from any endpoint. Define
transition rules in a domain/service layer and record:

-   Previous state
-   New state
-   Actor
-   Timestamp
-   Reason
-   Related event/reference

A status history is valuable for customer support, audits, and
debugging.

### Order line details

An order line should preserve the purchase facts, including SKU and
price snapshot. For partial fulfilment and returns, track quantities at
line level:

-   Ordered quantity
-   Fulfilled quantity
-   Cancelled quantity
-   Returned quantity
-   Refunded quantity

These quantities need business constraints. For example, fulfilled
quantity should not exceed the quantity eligible for fulfilment.

------------------------------------------------------------------------

## 8. Payments: the most failure-prone integration

Payment integration is not simply sending an amount to a provider and
trusting the response.

### Core payment concepts

-   **Payment intent/session:** A provider-side object representing an
    intended payment.
-   **Authorization:** Funds are reserved/approved but may not yet be
    captured.
-   **Capture:** Funds are collected.
-   **Void:** An authorization is cancelled before capture.
-   **Refund:** Collected funds are returned, fully or partially.
-   **Webhook/callback:** Provider sends an asynchronous event to your
    backend.
-   **Idempotency key:** A key that makes retries of the same logical
    operation safe.
-   **Provider reference:** An identifier used to correlate your record
    with the provider.
-   **Settlement:** Provider transfers funds to the merchant, often
    later and net of fees.

Payment providers differ. Understand the exact API and lifecycle of the
provider being used rather than assuming all providers behave alike.

### Recommended data model

A useful starting point:

-   `Payment`: logical payment record associated with an order.
-   `PaymentAttempt`: each attempt to pay, including provider, amount,
    currency, status, and reference.
-   `PaymentEvent`: incoming webhook/callback event with provider event
    ID, received time, processing status, and safe diagnostic metadata.
-   `Refund`: amount, currency, provider refund reference, status,
    reason, and actor.

An order may have multiple payment attempts. A payment may have multiple
partial refunds. Avoid assuming one order always maps to one provider
request.

### Safe payment flow

1.  Backend creates a local payment attempt with a unique internal ID.
2.  Backend calls provider using a stable idempotency key if supported.
3.  Provider returns a payment reference or checkout action.
4.  Customer completes the payment journey.
5.  Provider sends a signed webhook, or the backend verifies the
    transaction through a server-to-server API.
6.  Backend validates authenticity, provider reference, amount,
    currency, and expected order/payment relationship.
7.  Backend processes the event idempotently.
8.  Backend updates payment and order states within a database
    transaction.
9.  Backend triggers follow-up work, such as confirmation email or
    fulfilment, through an outbox/event mechanism or a reliable
    post-commit task.

### Never trust the browser redirect alone

A customer returning to `/payment/success` does not prove that the
payment succeeded. The redirect is a user-experience signal. Confirm the
payment using a verified webhook or provider-side status lookup.

### Safe payment and idempotent webhook flow

```mermaid
sequenceDiagram
    autonumber
    participant U as Customer Browser
    participant PG as Payment Provider
    participant WH as Webhook Endpoint
    participant DB as PostgreSQL
    participant Q as Outbox / Worker

    U->>PG: Completes 3DS / Card Payment
    PG-->>U: Redirect to /payment/success (UX hint ONLY)
    PG->>WH: POST /webhooks/payment (evt_991, HMAC sig, amount, currency)
    WH->>WH: Verify HMAC signature
    WH->>DB: TXN: INSERT PaymentEvent(UNIQUE provider_event_id=evt_991)
    WH->>DB: Verify amount, currency & order match
    WH->>DB: Update Payment=CAPTURED, Order=CONFIRMED + Insert OutboxEvent
    WH->>DB: COMMIT
    WH-->>PG: 200 OK
    Note over PG,WH: Provider retries same webhook (network hiccup / at-least-once)
    PG->>WH: POST /webhooks/payment (evt_991 duplicate!)
    WH->>DB: UNIQUE(provider_event_id) detects duplicate
    WH-->>PG: 200 OK (safe idempotent no-op)
    Q->>DB: Relay OutboxEvent -> Send confirmation & start fulfilment
```

### Webhook requirements

Webhooks may be:

-   Delivered more than once
-   Delayed
-   Delivered out of order
-   Retried after your endpoint times out
-   Sent while your application is temporarily unavailable

Therefore:

-   Verify signatures using the provider's documented method.
-   Store provider event IDs and enforce uniqueness where possible.
-   Make event handling idempotent.
-   Validate amount and currency, not only status.
-   Handle unknown or unsupported event types safely.
-   Return success only when the event has been durably accepted
    according to your design.
-   Keep a retry/reprocessing path for failed internal processing.
-   Do not expose secrets or sensitive payment data in logs.

### Idempotency

Suppose the provider sends the same `payment_succeeded` webhook five
times. Your system must not create five fulfilment jobs, deduct stock
five times, or send five confirmation messages.

Use a unique provider event ID or another stable idempotency key. Apply
the state transition once. A database uniqueness constraint is stronger
than relying only on application-level "check then insert" logic.

### Payment reconciliation

Webhooks are not a complete accounting strategy. Build a way to compare:

-   Internal payment attempts
-   Provider transactions
-   Provider settlements
-   Refunds
-   Chargebacks
-   Bank deposits

Reconciliation catches missed callbacks, mismatched amounts, delayed
settlements, and operational mistakes.

### Payment security

-   Never store raw card numbers or CVV.
-   Use provider-hosted checkout or tokenized fields where possible.
-   Keep API secrets out of source code and logs.
-   Validate webhook signatures.
-   Restrict and audit refund permissions.
-   Use HTTPS.
-   Understand the relevant PCI DSS scope with the payment provider and
    security/compliance team.

For an Egypt-based integration such as Paymob, study the exact
integration mode used by the project: hosted checkout, payment key,
wallet, card, cash-related flows, or another supported method. Confirm
the current provider documentation for signature verification, callback
behaviour, transaction lookup, refunds, and test/live credentials. Do
not assume the details of one Paymob integration mode apply to another.

------------------------------------------------------------------------

## 9. Shipping, delivery, and fulfilment

Shipping is a domain with its own rules and external integrations.

### Common shipping features

-   Delivery zones and serviceability
-   Shipping price calculation
-   Free shipping thresholds
-   Same-day or scheduled delivery
-   Carrier selection
-   Shipment creation and label generation
-   Tracking number and tracking events
-   Delivery attempts and exceptions
-   Cash on delivery (COD)
-   Split shipments
-   Return pickup

### Shipping fee calculation

A fee may depend on:

-   Destination area or postcode
-   Weight and dimensions
-   Order value
-   Number of packages
-   Delivery speed
-   Carrier contract
-   Cash-on-delivery fee
-   Remote-area surcharge

The backend should obtain or calculate the fee from trusted rules or
carrier APIs. Do not trust a shipping amount sent by the frontend.

### Shipment is not the same as order

One order may produce several shipments. Each shipment can have its own
carrier, tracking number, status, and delivery events. Model shipment
and order separately if the business requires split fulfilment.

### Carrier webhooks

Carrier events need the same defensive approach as payment webhooks:
authenticate, deduplicate, tolerate delays, store raw/safe event
metadata, and map external event names into internal states.

------------------------------------------------------------------------

## 10. Returns, cancellations, and refunds

Returns are not just an endpoint that changes an order status.

A return process may include:

1.  Customer requests return for one or more order lines.
2.  System checks the return window and eligibility.
3.  Support or automated rules approve/reject the request.
4.  Pickup or drop-off is arranged.
5.  Returned goods are received and inspected.
6.  Items are classified as sellable, damaged, or missing.
7.  Refund or exchange is initiated.
8.  Inventory is adjusted if the item is eligible for restocking.
9.  Return case is closed.

### Important questions

-   Can only part of an order be returned?
-   Can a customer return only part of a line quantity?
-   Who pays return shipping?
-   Is the original shipping fee refundable?
-   Are discounts recalculated when one item is returned?
-   What happens to a coupon after a partial return?
-   Can a refund be issued to a different payment method?
-   How are COD orders refunded?
-   Does returned stock become available immediately or only after
    inspection?

Do not automatically add returned items back to available stock before
the warehouse confirms they are sellable.

### Return, inspection, and conditional restocking flow

```mermaid
flowchart TD
    R1["Customer Requests Return (RMA)"] --> R2{"Within Return Window & Eligible?"}
    R2 -- "No" --> R3["Reject Return Request"]
    R2 -- "Yes" --> R4["Approve RMA & Arrange Pickup"]
    R4 --> R5["Warehouse Receives & Inspects Item"]
    R5 --> R6{"Inspection Outcome"}
    R6 -- "Sellable" --> R7["Stock Movement: +qty Available"]
    R6 -- "Damaged / Opened" --> R8["Stock Movement: Quarantine / Write-off (0 Available)"]
    R6 -- "Missing / Fraud" --> R9["Reject / Escalate to Support"]
    R7 --> R10["Issue Full/Partial Refund or Exchange"]
    R8 --> R10
    R10 --> R11["Close RMA Case & Record Audit Log"]
```

------------------------------------------------------------------------

## 11. Customer accounts, guest checkout, and addresses

Customer functionality often includes:

-   Registration and login
-   Password reset and account verification
-   Guest checkout
-   Multiple saved addresses
-   Default billing/shipping address
-   Order history
-   Saved carts or wishlists
-   Marketing preferences
-   Account deletion or anonymization workflows

### Address modelling

An address used by an old order should not silently change when the
customer edits their saved address. Snapshot the relevant address fields
on the order or preserve a versioned address record.

### Authorization

A customer must only access their own cart, addresses, orders, and
returns. Never rely on a frontend filter to enforce ownership. Apply
authorization in every backend query and object-level operation.

------------------------------------------------------------------------

## 12. Search, filtering, and product discovery

Product discovery affects both customer experience and database
performance.

Common search capabilities:

-   Full-text search by name, description, SKU, and brand
-   Category and attribute filters
-   Price range
-   Availability
-   Rating
-   Sorting by price, popularity, newest, or relevance
-   Facets and result counts
-   Synonyms, typo tolerance, and language-aware search

### Database versus search engine

A relational database may be sufficient for a small catalogue. As search
complexity and scale increase, a dedicated engine such as Elasticsearch
or OpenSearch may help.

A search index is usually a derived read model, not the source of truth.
Product changes need to propagate reliably to the index. Plan for
reindexing and eventual consistency.

### Pagination

Offset pagination is easy but can become expensive at large offsets and
can behave poorly while records are changing. Cursor/keyset pagination
is often a better fit for large catalogues or feeds.

------------------------------------------------------------------------

## 13. Ecommerce architecture

### Start with a modular monolith unless there is a real reason not to

A modular Django monolith can have apps or modules such as:

``` text
accounts/
catalog/
pricing/
inventory/
carts/
checkout/
orders/
payments/
shipping/
promotions/
returns/
notifications/
reporting/
```

Keep domain boundaries clear. Avoid circular dependencies and avoid
putting all business logic in views, serializers, signals, or model
`save()` methods.

A useful layering approach:

-   **API layer:** HTTP parsing, authentication, validation, response
    mapping.
-   **Application/service layer:** Use cases such as `place_order`,
    `reserve_stock`, `capture_payment`.
-   **Domain layer:** Business rules, entities, value objects, state
    transitions.
-   **Infrastructure layer:** ORM, payment provider clients, carrier
    clients, email, Redis, task queue.

You do not need to implement heavyweight domain-driven design
everywhere. The purpose is to keep business rules understandable and
testable.

### When microservices might make sense

Consider splitting a domain only when there is a measurable need, such
as:

-   Independent scaling requirements
-   Independent deployment ownership
-   Different reliability or security boundaries
-   A team structure that supports service ownership
-   A domain with a genuinely different technology or data lifecycle

Microservices add network failures, distributed transactions,
observability requirements, deployment complexity, and data consistency
problems. They are not automatically more scalable or professional.

### Synchronous versus asynchronous work

Keep the customer-facing request synchronous when the customer needs an
immediate answer and the work is bounded.

Use background processing for work such as:

-   Sending email/SMS
-   Generating invoices or exports
-   Carrier status polling
-   Search indexing
-   Expiring reservations
-   Reconciliation
-   Retryable provider operations
-   Analytics aggregation

With Celery, design tasks as at-least-once operations: a task may
execute more than once. Make them idempotent. Set timeouts, retry only
appropriate failures, use exponential backoff with jitter, monitor queue
age, and define dead-letter/manual recovery procedures.

### The dual-write problem and transactional outbox

A common bug:

1.  Database transaction commits an order.
2.  Application publishes a Celery task or message.
3.  Process crashes between those steps.

The order exists, but the event was never published.

The reverse can also happen if a message is published before a
transaction rolls back.

A transactional outbox addresses this by writing the business change and
an outbox event in the same database transaction. A worker later
publishes/processes the event and marks it delivered. Consumers still
need idempotency.

For simpler Django/Celery applications, `transaction.on_commit()` is
useful to avoid tasks running before a transaction commits, but it does
not fully solve the crash window between commit and task publication.

### Dual-write failure vs transactional outbox

```mermaid
sequenceDiagram
    participant App as App Service
    participant DB as PostgreSQL
    participant Relay as Outbox Relay Worker
    participant Q as Celery / Broker

    Note over App,Q: ❌ Dual-Write Bug (Non-Atomic)
    App->>DB: COMMIT Order #77
    Note over App: 💥 Process crashes before broker call!
    App--xQ: Publish task (LOST FOREVER)

    Note over App,Q: ✅ Transactional Outbox (Atomic)
    App->>DB: BEGIN TXN -> INSERT Order #77 + INSERT OutboxEvent(PENDING) -> COMMIT
    Note over App: Even if App crashes here, OutboxEvent is durable in SQL
    Relay->>DB: Poll PENDING OutboxEvents (FOR UPDATE SKIP LOCKED)
    Relay->>Q: Publish ORDER_CONFIRMED (idempotent consumer)
    Relay->>DB: Mark OutboxEvent DELIVERED
```

### Cache strategy

Potential cache targets:

-   Category trees
-   Product detail/read models
-   Navigation menus
-   Configuration and shipping zones
-   Frequently used reference data

Be careful caching:

-   Stock availability
-   Customer-specific prices
-   Coupon eligibility
-   Cart totals
-   Payment status

These values can change quickly or be user-specific. Define TTLs and
invalidation rules. A cache must never become the authority for
financial or inventory correctness.

------------------------------------------------------------------------

## 14. Database modelling and transaction design

Ecommerce is relational and transaction-heavy. PostgreSQL and SQL Server
are both capable choices when modelled and operated correctly.

### Typical entities and relationships

``` text
Customer 1 --- * Address
Customer 1 --- * Cart
Cart 1 --- * CartItem
Product 1 --- * ProductVariant
ProductVariant 1 --- * InventoryBalance
Order 1 --- * OrderLine
Order 1 --- * PaymentAttempt
PaymentAttempt 1 --- * PaymentEvent
Payment 1 --- * Refund
Order 1 --- * Shipment
Shipment 1 --- * ShipmentItem
OrderLine 1 --- * ReturnLine
```

This is a conceptual map, not a schema to copy blindly.

```mermaid
erDiagram
    CUSTOMER ||--o{ ADDRESS : saves
    CUSTOMER ||--o{ CART : owns
    CART ||--o{ CART_ITEM : contains
    PRODUCT ||--|{ PRODUCT_VARIANT : has
    PRODUCT_VARIANT ||--o{ INVENTORY_BALANCE : "stocked per warehouse"
    PRODUCT_VARIANT ||--o{ INVENTORY_RESERVATION : holds
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_LINE : snapshots
    PRODUCT_VARIANT ||--o{ ORDER_LINE : referenced_by
    ORDER ||--o{ PAYMENT : has
    PAYMENT ||--o{ PAYMENT_ATTEMPT : tries
    PAYMENT_ATTEMPT ||--o{ PAYMENT_EVENT : logs_webhooks
    PAYMENT ||--o{ REFUND : issues
    ORDER ||--o{ SHIPMENT : dispatches
    SHIPMENT ||--|{ SHIPMENT_ITEM : packs
    ORDER_LINE ||--o{ RETURN_LINE : returns
    ORDER ||--o{ OUTBOX_EVENT : emits
```

### Constraints are business protection

Use database constraints for invariants that must always hold:

-   Unique SKU
-   Unique provider event ID
-   Unique idempotency key within its scope
-   Positive quantity
-   Non-negative amounts where applicable
-   Unique customer/coupon redemption where required
-   Valid foreign keys
-   Unique order number

Application validation improves error messages, but database constraints
protect against races and alternate code paths.

### Indexing

Typical candidates:

-   SKU unique index
-   Product status/category indexes
-   Order `(customer_id, created_at)` index
-   Order status + created timestamp for operations queues
-   Payment provider reference unique index
-   Inventory `(sku_id, warehouse_id)` unique index
-   Reservation expiry index
-   Webhook event ID unique index

Index according to real query patterns and execution plans. Every
additional index has write and storage cost.

### Transactions and isolation

Use transactions for logically atomic operations, especially:

-   Reserving stock
-   Creating an order and its lines
-   Applying a limited-use coupon
-   Recording a payment state transition
-   Processing a return and inventory adjustment

Understand your database's isolation level, row locks, deadlocks, lock
ordering, and retry behaviour. A transaction does not automatically make
a multi-service workflow atomic.

### Avoid common data mistakes

-   Do not delete products referenced by historical orders.
-   Do not derive old order totals from current catalogue prices.
-   Do not store a single stock count when stock varies by
    warehouse/SKU.
-   Do not use floats for money.
-   Do not rely on application-only uniqueness checks.
-   Do not store every status as unrelated booleans.
-   Do not make an order's only payment reference overwrite previous
    attempts.

------------------------------------------------------------------------

## 15. API design for ecommerce

Design APIs around business operations and resources.

Example endpoint groups:

``` text
GET    /api/products/
GET    /api/products/{slug}/
GET    /api/categories/
GET    /api/cart/
POST   /api/cart/items/
PATCH  /api/cart/items/{id}/
DELETE /api/cart/items/{id}/
POST   /api/checkout/quote/
POST   /api/orders/
GET    /api/orders/{id}/
POST   /api/orders/{id}/cancel/
POST   /api/payments/{id}/refunds/
POST   /api/webhooks/payment-provider/
GET    /api/orders/{id}/shipments/
POST   /api/returns/
```

Names and boundaries depend on the product. The important point is that
the API expresses use cases and does not let the client directly dictate
internal state.

### API design checklist

-   Validate types, quantities, currencies, and identifiers.
-   Enforce object ownership and role permissions.
-   Use consistent error formats.
-   Paginate list endpoints.
-   Support filtering and sorting deliberately.
-   Avoid N+1 queries with `select_related` and `prefetch_related`.
-   Use idempotency for operations that may be retried.
-   Version APIs when breaking changes are necessary.
-   Add rate limits to sensitive and expensive endpoints.
-   Avoid exposing internal provider secrets, stack traces, or
    unnecessary customer data.

### Example: quote versus order

A checkout quote can calculate and return the expected total, but it is
not a guarantee that the same price or stock will still be available
later. At order placement, revalidate and either accept the final amount
or return a clear conflict requiring the customer to review the changed
quote.

------------------------------------------------------------------------

## 16. Security and abuse prevention

Ecommerce systems handle accounts, addresses, purchase history, and
financial workflows. Security failures can directly cost money.

### Core security controls

-   Authentication and authorization on every protected resource
-   Object-level access checks to prevent IDOR/BOLA
-   Strong password hashing and secure password reset
-   MFA for staff/admin accounts where appropriate
-   Rate limits for login, OTP, coupon attempts, and checkout
-   CSRF protection for cookie-authenticated browser sessions
-   Strict CORS configuration
-   HTTPS everywhere
-   Secure cookie settings
-   Input validation and output encoding
-   Parameterized SQL / ORM use
-   Secrets management and rotation
-   Audit logs for privileged actions
-   Least-privilege database and service accounts
-   Backups with tested restore procedures

### Common ecommerce abuse

-   Coupon brute forcing
-   Account takeover
-   Card testing
-   Fake orders
-   Inventory hoarding through repeated reservations
-   Price manipulation through client requests
-   Refund abuse
-   Scraping and automated checkout
-   Gift-card or wallet balance abuse
-   Enumeration of customer/order IDs

Use layered controls. A CAPTCHA alone is not a complete abuse-prevention
strategy.

### Protect staff operations

Admin actions can be more dangerous than customer endpoints. Restrict
who can change prices, issue refunds, adjust stock, cancel orders,
export customer data, or change payment settings. Record who did what
and when.

------------------------------------------------------------------------

## 17. Testing strategy

Ecommerce needs more than happy-path unit tests. The most valuable tests
cover money, concurrency, retries, and state transitions.

### Test layers

1.  **Unit tests:** Price calculations, promotion rules, eligibility,
    state transitions.
2.  **Integration tests:** ORM transactions, constraints, payment
    client, Redis, Celery.
3.  **API tests:** Authentication, permissions, validation, response
    contracts.
4.  **End-to-end tests:** Browse → cart → checkout → payment →
    fulfilment.
5.  **Concurrency tests:** Simultaneous attempts to buy the final unit
    or redeem the last coupon.
6.  **Failure tests:** Provider timeout, duplicate webhook, worker
    crash, database rollback.
7.  **Regression tests:** Previously fixed pricing, stock, and order
    bugs.

### High-value scenarios

-   Two customers buy the final available item at the same time.
-   Customer double-clicks the place-order button.
-   API client retries after a timeout even though the server committed
    the order.
-   Provider sends the same success webhook multiple times.
-   Payment succeeds but the browser never returns.
-   Payment provider times out after it has actually created the
    payment.
-   Payment is confirmed after the reservation has expired.
-   Coupon has one redemption remaining and two requests arrive
    concurrently.
-   Product price changes between quote and order placement.
-   Customer edits their saved address after placing an order.
-   One shipment is delivered while another is still in transit.
-   A partial refund is requested twice.
-   A Celery task is executed twice.
-   Search index is temporarily unavailable while catalogue updates
    continue.

### Test with production-like infrastructure

SQLite tests may not expose PostgreSQL or SQL Server locking behaviour.
Use the actual database engine for concurrency and transaction tests.
Use provider sandbox environments and controlled webhook fixtures.

------------------------------------------------------------------------

## 18. Observability and production operations

You need to understand what is happening across the full order
lifecycle.

### Metrics worth tracking

**Business metrics** - Orders created, confirmed, cancelled - Checkout
conversion - Payment success/failure rate - Refund rate - Average order
value - Stockout rate - Fulfilment and delivery time

**Technical metrics** - API latency and error rate - Database query
latency and connection pool usage - Lock waits and deadlocks - Queue
depth and oldest task age - Celery retry/failure counts - Webhook
delivery and processing latency - Payment-provider timeout/error rate -
Cache hit rate - Search indexing lag

### Structured logs and correlation

Use IDs to trace a purchase across systems:

-   `request_id`
-   `customer_id` (avoid unnecessary personal data)
-   `cart_id`
-   `order_id`
-   `payment_attempt_id`
-   `provider_reference`
-   `shipment_id`
-   `task_id`

Do not log card data, passwords, tokens, full secrets, or unnecessary
personal information.

### Operational dashboards and alerts

Alert on symptoms that matter:

-   Payment success rate drops
-   Orders stuck pending payment
-   Paid orders not entering fulfilment
-   Reservations not expiring
-   Queue age grows
-   Webhook processing failures increase
-   Inventory becomes negative
-   Provider settlement differs from internal records

A dashboard without alert ownership and runbooks is not enough. Define
who investigates and how to recover.

------------------------------------------------------------------------

## 19. Performance and scaling

Ecommerce traffic is often uneven. Campaigns, flash sales, payday,
seasonal events, and influencer traffic can produce sharp spikes.

### Start by measuring

Measure:

-   Requests per second by endpoint
-   p50, p95, and p99 latency
-   Database query count and time
-   Cache hit ratio
-   Connection pool saturation
-   Queue backlog
-   External provider latency
-   CPU, memory, and worker utilization

### Common optimization priorities

1.  Fix slow SQL using execution plans and appropriate indexes.
2.  Eliminate N+1 queries.
3.  Paginate large catalogue and order lists.
4.  Cache safe, frequently read data.
5.  Move slow non-critical work to background jobs.
6.  Use connection pooling carefully.
7.  Control concurrency and protect downstream dependencies.
8.  Load test realistic customer journeys, not just one endpoint.
9.  Apply backpressure and graceful degradation.
10. Scale the bottleneck, not every component indiscriminately.

### Flash-sale engineering

A flash sale stresses inventory and checkout simultaneously. Consider:

-   Queueing or throttling checkout attempts
-   Atomic stock reservation
-   Reservation expiry
-   Per-customer purchase limits
-   Rate limiting and bot protection
-   Precomputed product pages and cache
-   Avoiding expensive synchronous work
-   Monitoring database lock contention
-   Clear out-of-stock behaviour

Do not solve a flash sale by blindly adding application workers if the
database is already saturated.

------------------------------------------------------------------------

## 20. Admin, operations, and customer support

The admin system is part of the product, not an afterthought.

Staff may need to:

-   Create and update products and variants
-   Upload and order images
-   Adjust stock with a reason
-   View and filter orders
-   Confirm or cancel orders
-   See payment attempts and provider references
-   Issue full or partial refunds
-   Create shipments and track delivery
-   Process returns and exchanges
-   Manage promotions
-   Export reports
-   Review audit history

Design workflows around the actual people using them: warehouse
operators, customer support, finance, merchandising, and administrators.
Each role needs different permissions and information.

------------------------------------------------------------------------

## 21. Analytics and reporting

Operational data and analytical reporting have different access
patterns.

Common reports:

-   Sales by day, product, category, and channel
-   Gross sales versus discounts and refunds
-   Orders by status
-   Payment success by provider/method
-   Inventory ageing and stock movement
-   Best-selling and low-stock SKUs
-   Return reasons
-   Delivery performance
-   Customer repeat-purchase rate

Clarify every metric's definition. For example, "sales" could mean order
value, paid value, shipped value, or settled funds. Reports should state
which one they use.

For large datasets, avoid running expensive analytical queries on the
primary transactional database without understanding their impact.
Consider replicas, reporting tables, materialized views, or a warehouse
as requirements grow.

------------------------------------------------------------------------

## 22. Ecommerce-specific product decisions

Before implementing a feature, ask the business questions behind it.

### Business model

-   B2C, B2B, marketplace, subscription, or hybrid?
-   One seller or multiple sellers?
-   Physical goods, digital goods, services, or a mix?
-   One country or multiple markets?
-   One currency or multiple currencies?
-   Guest checkout or account required?

### Commercial rules

-   Are prices tax-inclusive?
-   Which tax rules apply?
-   Can discounts stack?
-   What is the cancellation policy?
-   What is the return window?
-   How are shipping fees calculated?
-   Are there minimum order values?
-   Is COD available?
-   When is payment captured?

### Operational rules

-   How many warehouses?
-   Who owns stock accuracy?
-   Can an order be split?
-   What happens when an item is unavailable after purchase?
-   Which carriers and payment providers are used?
-   Who can approve refunds and stock adjustments?

### Technical constraints

-   Expected catalogue size
-   Expected order volume and traffic spikes
-   Required availability and recovery objectives
-   Data retention and privacy requirements
-   Integration reliability and rate limits
-   Required languages and currencies
-   Existing infrastructure and deployment process

These questions prevent building the wrong system efficiently.

------------------------------------------------------------------------

## 23. Common ecommerce engineering mistakes

1.  Treating the cart as the order.
2.  Trusting totals, discounts, stock, or shipping fees from the
    frontend.
3.  Treating a browser redirect as proof of payment.
4.  Assuming webhooks arrive once and in order.
5.  Forgetting idempotency on order creation, payment, refunds, and
    background jobs.
6.  Using floating-point numbers for money.
7.  Storing only the current product price instead of order price
    snapshots.
8.  Using one stock field for a multi-variant or multi-warehouse
    catalogue.
9.  Updating inventory without transaction or concurrency protection.
10. Using one status field for order, payment, fulfilment, and return
    lifecycles.
11. Publishing a task/message separately from a database transaction
    without handling the dual-write failure.
12. Deleting catalogue records needed by historical orders.
13. Automatically restocking returned goods before inspection.
14. Ignoring partial shipments and partial refunds.
15. Giving support staff broad, unaudited permissions.
16. Testing only successful payment flows.
17. Assuming a cache is authoritative.
18. Splitting into microservices before understanding the domain.
19. Building reports without agreeing on metric definitions.
20. Failing to provide operational tools for stuck orders and failed
    integrations.

------------------------------------------------------------------------

## 24. A practical learning roadmap

Do not try to learn every ecommerce topic at the same depth at once.
Learn the domain through one end-to-end store.

### Phase 1 --- Understand the domain

Study: - Product versus SKU - Cart versus order - Pricing and
discounts - Inventory and reservations - Order/payment/fulfilment state
separation - Shipping, returns, and refunds

Deliverable: Draw the lifecycle of a customer purchase and explain every
state transition.

### Phase 2 --- Build a catalogue and cart

Implement: - Products, categories, variants, and SKUs - Product
listing/detail APIs - Filtering, sorting, and pagination - Guest and
authenticated carts - Cart merge after login

Deliverable: A customer can browse products and build a cart, with
server-side validation.

### Phase 3 --- Pricing and inventory

Implement: - Decimal-safe money handling - Price calculation service -
Coupon rules - Inventory by SKU - Atomic reservation and expiry -
Concurrency tests for the final unit

Deliverable: Two simultaneous customers cannot purchase the same final
unit.

### Phase 4 --- Orders and checkout

Implement: - Checkout quote - Address snapshot - Order and order-line
snapshots - Explicit order state machine - Idempotent order placement -
Order history and permissions

Deliverable: A valid order can be created exactly once despite client
retries.

### Phase 5 --- Payment integration

Use a provider sandbox: - Create payment attempts - Initiate payment -
Verify webhook authenticity - Deduplicate provider events - Confirm
payment server-side - Handle timeout, failure, and retry - Implement
refund flow - Reconcile internal records with provider transactions

Deliverable: Payment state remains correct when callbacks are
duplicated, delayed, or missed.

### Phase 6 --- Fulfilment and returns

Implement: - Shipment and shipment-item records - Tracking events -
Partial fulfilment - Cancellation rules - Return request and
inspection - Partial/full refunds - Inventory restocking rules

Deliverable: One order can be partially shipped, partially returned, and
partially refunded without corrupting totals.

### Phase 7 --- Production readiness

Add: - Structured logging and correlation IDs - Metrics and alerts -
Celery retry strategy and task idempotency - Transactional outbox where
appropriate - Rate limiting and permissions - Backups and restore test -
Load and failure tests - Admin workflows and audit logs

Deliverable: You can explain how to detect and recover from a stuck
order, failed webhook, or growing task queue.

------------------------------------------------------------------------

## 25. Suggested practice project

Build a small but realistic single-merchant ecommerce backend. Avoid
adding every feature immediately.

### Initial scope

-   Django + Django REST Framework
-   PostgreSQL
-   Redis
-   Celery
-   Docker Compose
-   Swagger/OpenAPI
-   Automated tests

### Features in order

1.  Catalogue: products, categories, variants, SKUs, images.
2.  Accounts: registration, login, addresses, guest checkout.
3.  Cart: add/update/remove items, merge carts.
4.  Pricing: price snapshots, coupon validation, totals.
5.  Inventory: warehouse stock, reservations, expiry.
6.  Checkout: quote and order creation.
7.  Payments: provider sandbox, webhook verification, idempotency.
8.  Fulfilment: shipments and tracking events.
9.  Returns: return requests, inspection, refunds, stock adjustment.
10. Operations: admin screens, audit history, stuck-order dashboard.

### Suggested high-level project structure

``` text
ecommerce/
    config/
    apps/
        accounts/
        catalog/
        pricing/
        inventory/
        carts/
        checkout/
        orders/
        payments/
        shipping/
        promotions/
        returns/
        notifications/
        audit/
    shared/
        money/
        idempotency/
        integrations/
        events/
    tests/
    docker-compose.yml
```

This is a starting point, not a requirement to create one app per table.
Keep modules cohesive and avoid premature abstraction.

### Minimum acceptance criteria

-   A product has variants and each variant has a unique SKU.
-   A cart cannot dictate its own price.
-   Checkout recalculates totals on the server.
-   An order preserves the price and address agreed at purchase time.
-   Inventory reservation is concurrency-safe.
-   A repeated order request does not create duplicate orders.
-   A repeated payment webhook does not repeat side effects.
-   A customer cannot read another customer's order.
-   A partial refund is represented accurately.
-   A return does not restock damaged goods.
-   Every important state transition is traceable.
-   Failed background work can be retried or manually recovered.

------------------------------------------------------------------------

## 26. Interview preparation: questions you should be able to answer

For each question below, expand the model answer to review the **business invariant**, **failure scenario**, **database / architecture mechanism**, and **how to test and monitor it**.

### Domain questions

1. **What is the difference between a product and a SKU?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** A `Product` is the customer-facing commercial concept (e.g., "Classic T-Shirt"), whereas a `SKU` (Stock Keeping Unit / `ProductVariant`) is the concrete sellable unit (e.g., `TSHIRT-BLK-M`) that owns inventory, barcode, weight, and often price.
   - **Failure scenario:** Storing `stock` directly on `Product` makes it impossible to track Size M selling out while Size L still has 20 units, leading to oversold variants or broken fulfilment picks.
   - **Database / architecture mechanism:** Model `Product 1 --- * ProductVariant` with a `UNIQUE(sku)` constraint on `ProductVariant` and foreign keys from `InventoryBalance` and `OrderLine` pointing to `ProductVariant`.
   - **Test & monitor:** Unit/integration tests enforcing unique SKUs and variant-level stock checks; monitor stockout rates and pick-error rates per SKU.
   </details>

2. **Why should an order line store a price snapshot?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** Historical orders are immutable commercial contracts; they must always reflect the exact unit price, SKU name, currency, discount allocation, and tax agreed at purchase time.
   - **Failure scenario:** A merchant raises prices next week or runs a flash sale; if old orders join live `ProductVariant.price`, customer receipts, refund calculations, and finance reports silently corrupt.
   - **Database / architecture mechanism:** Store snapshot columns directly on `OrderLine` (`sku`, `product_name_snapshot`, `unit_price`, `discount_amount`, `tax_amount`, `currency`, `line_total`) using `DecimalField` or integer minor units. Archive/discontinue catalog items instead of hard-deleting.
   - **Test & monitor:** Regression test that updates a catalog price after placing an order and asserts the historical order total and refund eligibility remain unchanged.
   </details>

3. **What is the difference between an order, payment, and shipment status?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** Commercial agreement (`Order`), money movement (`Payment`), physical dispatch (`Shipment/Fulfilment`), and post-delivery returns (`Return`) evolve along independent lifecycles.
   - **Failure scenario:** Collapsing everything into one status enum or `is_paid` boolean breaks on real workflows—e.g., an order that is `CAPTURED` but still `UNFULFILLED`, or `DELIVERED` with a `PARTIALLY_REFUNDED` return.
   - **Database / architecture mechanism:** Store separate status dimensions (`order_status`, `payment_status`, `fulfilment_status`, `return_status`) plus an append-only `StatusHistory` table and domain service guards that reject illegal transitions.
   - **Test & monitor:** State-machine unit tests for every allowed and forbidden transition; alert on stuck cross-state combinations (e.g., `payment_status=CAPTURED` + `fulfilment_status=UNFULFILLED` for > 2 hours).
   </details>

4. **How would you support partial fulfilment?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** One order may be dispatched across multiple shipments or warehouses, and the sum of shipped quantities for any line must never exceed its eligible ordered quantity.
   - **Failure scenario:** Assuming a 1:1 `order.tracking_number` field prevents shipping in-stock item A today while backordered item B ships next week, or causes double-shipping of the same unit.
   - **Database / architecture mechanism:** Model `Order 1 --- * Shipment 1 --- * ShipmentItem(order_line_id, quantity)`. Track `ordered_qty`, `fulfilled_qty`, and `cancelled_qty` on `OrderLine` with transactional checks (`fulfilled_qty <= ordered_qty - cancelled_qty`) and derive `Order.fulfilment_status` (`UNFULFILLED`, `PARTIALLY_FULFILLED`, `FULFILLED`).
   - **Test & monitor:** Integration tests dispatching 2 shipments for a 3-unit line and rejecting over-fulfilment; track split-shipment ratio and time-to-full-fulfilment metrics.
   </details>

5. **How would you model a return and partial refund?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** Returns are inspected before restocking, and cumulative refunds against a payment must never exceed the captured amount (minus already-refunded amounts and non-refundable fee rules).
   - **Failure scenario:** Auto-restocking damaged returns sells broken goods to the next customer; double-clicking "Issue Refund" in admin refunds the same item twice.
   - **Database / architecture mechanism:** Model `ReturnRequest` + `ReturnLine(order_line_id, qty, condition)` and `Payment 1 --- * Refund(amount, currency, idempotency_key, provider_ref, actor)`. Only write a `+qty` `StockMovement` to sellable inventory after inspection marks `condition=SELLABLE`; enforce cumulative refund caps inside a DB transaction locking the `Payment` row.
   - **Test & monitor:** Tests for partial return with damaged vs sellable items and duplicate partial refund requests; monitor refund rate, restock mismatch, and audit logs for every staff refund.
   </details>

6. **How do coupons enforce global and per-customer limits?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** A coupon with `max_redemptions = 100` or `per_customer_limit = 1` must never be redeemed beyond its cap, even under concurrent checkouts.
   - **Failure scenario:** Two parallel requests from the same user (or 50 bots racing for the final redemption) both read `redemptions_used = 99` and apply the discount.
   - **Database / architecture mechanism:** Store a `CouponRedemption(coupon_id, customer_id, order_id)` table with `UNIQUE(coupon_id, customer_id)` (for 1-per-user rules) and update `Coupon.redemptions_used` inside the checkout transaction via atomic conditional update (`UPDATE coupons SET used = used + 1 WHERE id = $1 AND used < max_uses`). Release or mark void if payment fails/expires per business policy.
   - **Test & monitor:** Concurrency test firing simultaneous redemptions for the last remaining coupon slot against PostgreSQL; alert on abnormal coupon redemption spikes or brute-force attempts.
   </details>

### Backend and database questions

7. **How do you prevent overselling the last item?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** `available = on_hand - reserved` must never drop below zero for non-backorder SKUs.
   - **Failure scenario:** Classic TOCTOU race: two requests read `available = 1` concurrently and both commit reservations, yielding `available = -1`.
   - **Database / architecture mechanism:** Use PostgreSQL/SQL Server transactional concurrency control—either an atomic conditional update (`UPDATE inventory_balance SET reserved = reserved + $qty WHERE sku_id = $1 AND warehouse_id = $2 AND (on_hand - reserved) >= $qty`, asserting `rowcount == 1`) or `SELECT ... FOR UPDATE` inside `transaction.atomic()`, backed by a `CHECK (on_hand >= reserved)` constraint and an `InventoryReservation(expires_at)` row.
   - **Test & monitor:** Multi-threaded/multi-connection pytest concurrency test against real PostgreSQL (not SQLite) racing 10 buyers on stock=1 and asserting exactly 1 succeeds; alert immediately if `available < 0` or lock-wait latency spikes.
   </details>

8. **How would you make order creation idempotent?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** Retrying the exact same logical checkout request (double-click, flaky mobile network, client retry) must produce at most one order, one stock reservation, and one payment attempt.
   - **Failure scenario:** A customer taps "Place Order" twice or their HTTP client retries after a proxy timeout, creating two identical orders and double-charging them.
   - **Database / architecture mechanism:** Require an `Idempotency-Key` header scoped to `(customer_id, endpoint, idempotency_key)` with a database `UNIQUE` constraint and request-payload fingerprint. On first arrival, create the idempotency record and order inside one transaction; on retries, return the stored response (or `409` if payload differs or still in-flight).
   - **Test & monitor:** API & concurrency tests sending the same `Idempotency-Key` sequentially and simultaneously; track idempotency replay hit rate and conflict counts.
   </details>

9. **What if the client times out after the order was committed?**
   <details>
   <summary>Model answer</summary>

   - **Business invariant:** The server's committed order remains the single source of truth; the client must safely recover the existing order and payment action without creating a duplicate.
   - **Failure scenario:** Backend commits Order #500, response drops due to mobile signal loss; user retries checkout and ends up with Order #501 as well.
   - **Database / architecture mechanism:** Because order creation is protected by a persisted `Idempotency-Key`, the client's retry hits the existing idempotency record and receives the original `201` payload (Order #500 + payment `next_action`). Customers can also resume unpaid orders via `GET /api/orders/`.
   - **Test & monitor:** Failure-injection test simulating a dropped response post-commit followed by a client retry; monitor client timeout rates and pending-payment order counts.
   </details>

10. **What if a payment webhook is delivered twice?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** At-least-once webhook delivery must cause exactly-once state transitions, stock commitments, confirmation emails, and fulfilment jobs.
    - **Failure scenario:** Provider sends `payment_succeeded` 5 times; naive handler queues 5 fulfilment jobs, sends 5 emails, or deducts stock 5 times.
    - **Database / architecture mechanism:** Verify the HMAC signature, then inside `transaction.atomic()` insert a `PaymentEvent` guarded by `UNIQUE(provider_event_id)` (or `ON CONFLICT DO NOTHING`). If already present, return `200 OK` immediately. Also guard the state transition itself (`WHERE status = 'PENDING'`) and verify `amount` and `currency`.
    - **Test & monitor:** Integration test replaying the same signed webhook payload concurrently from multiple threads; monitor duplicate webhook counts, signature failures, and webhook processing latency.
    </details>

11. **What if the payment provider times out after it has actually created the transaction?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Ambiguous outbound payment calls must never result in blind duplicate charges or lost confirmed payments.
    - **Failure scenario:** Backend calls provider to create/capture a payment, gets a read timeout, marks the attempt `FAILED`, and the user retries—getting charged twice when the first provider call had actually succeeded.
    - **Database / architecture mechanism:** Persist a local `PaymentAttempt` *before* calling the provider and send a stable provider `Idempotency-Key` tied to that attempt. On timeout, mark the attempt `UNKNOWN/PENDING_VERIFICATION` (never blindly `FAILED`), then resolve truth via incoming signed webhooks, a scheduled server-to-server status lookup job, and daily settlement reconciliation.
    - **Test & monitor:** Failure test mocking a provider timeout where the sandbox still records a charge; alert on `PaymentAttempt` rows stuck in `UNKNOWN/INITIATED` beyond a threshold.
    </details>

12. **How would you handle a deadlock during stock reservation?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Multi-item checkouts reserving overlapping SKUs must complete atomically without permanently failing or leaving partial reservations.
    - **Failure scenario:** Order A locks `SKU-1` then waits for `SKU-2`; concurrently Order B locks `SKU-2` then waits for `SKU-1`, causing a PostgreSQL deadlock (`40P01`).
    - **Database / architecture mechanism:** Acquire row locks in a **strict deterministic order** (e.g., sort cart items by `(warehouse_id, sku_id)` ascending before running `SELECT ... FOR UPDATE`), keep transactions short (zero external network calls inside the lock), and wrap the reservation transaction in a bounded retry loop with jitter for serialization/deadlock errors.
    - **Test & monitor:** Concurrency test checking out `[SKU-A, SKU-B]` and `[SKU-B, SKU-A]` simultaneously against PostgreSQL; monitor DB `deadlocks` counter and lock-wait durations.
    </details>

13. **How would you index a customer's order history?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Customer order history must load quickly and deterministically as the `orders` table grows to millions of rows, returning only the authenticated customer's orders.
    - **Failure scenario:** Querying `WHERE customer_id = $1 ORDER BY created_at DESC` without a composite index triggers expensive filesorts or full scans, and deep `OFFSET` pagination degrades linearly while skipping/duplicating rows during inserts.
    - **Database / architecture mechanism:** Add a composite B-tree index on `orders(customer_id, created_at DESC, id DESC)` and use cursor/keyset pagination (`WHERE customer_id = $1 AND (created_at, id) < ($cursor_ts, $cursor_id) LIMIT 20`). Avoid N+1 queries on order lines using `prefetch_related`.
    - **Test & monitor:** Run `EXPLAIN (ANALYZE, BUFFERS)` verifying an Index Scan with zero sort spill; track endpoint p95/p99 latency and query counts in APM.
    </details>

14. **How do you ensure a Celery task is safe to retry?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Because Celery provides at-least-once execution (worker crash after side effect, ack timeout, broker redelivery), running the same task twice must produce the same final business state.
    - **Failure scenario:** A retry sends duplicate SMS/emails, creates duplicate carrier shipments, or calls a refund API twice.
    - **Database / architecture mechanism:** Pass entity IDs (not stale full objects), check current DB state inside a transaction before acting, enforce DB uniqueness constraints (e.g., `UNIQUE(order_id, notification_type)` or provider `Idempotency-Key`), configure explicit timeouts + exponential backoff with jitter, retry only transient errors (not 4xx validation bugs), and route exhausted tasks to a dead-letter/manual recovery queue.
    - **Test & monitor:** Integration test invoking the task function twice with the same arguments and asserting zero duplicate side effects; monitor queue depth, oldest task age, retry counts, and dead-letter size.
    </details>

15. **What is the transactional outbox pattern and when would you use it?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Whenever a critical database state change commits (e.g., order confirmed, payment captured), its downstream event/job must be guaranteed to be published eventually—and never published if the transaction rolls back.
    - **Failure scenario:** Dual-write bug: app commits `Order` to PostgreSQL, then crashes before publishing the Celery task (event lost forever), or publishes before rollback (phantom fulfilment). Even `transaction.on_commit()` leaves a crash window between SQL commit and broker ack.
    - **Database / architecture mechanism:** Insert an `OutboxEvent(id, event_type, payload, status='PENDING')` row inside the **same** `transaction.atomic()` block as the business write. A background relay worker polls pending rows (`SELECT ... FOR UPDATE SKIP LOCKED`), publishes them to Celery/Kafka, and marks them `DELIVERED`. Consumers remain idempotent.
    - **Test & monitor:** Failure test crashing the app right after DB commit and verifying the relay still delivers the event; alert on undelivered outbox row age and backlog count.
    </details>

### System design questions

16. **Design a checkout system for a flash sale.**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Protect stock correctness (`available >= 0`) and checkout stability under 10–100× sudden traffic spikes without overselling or melting the primary database.
    - **Failure scenario:** Thousands of users and bots hammer checkout simultaneously, saturating DB connections and row locks on one hot SKU; blindly adding app workers worsens DB lock contention and causes full-site outage.
    - **Database / architecture mechanism:** Precompute and CDN/Redis-cache read-heavy catalog pages; put edge rate-limiting, bot protection, per-customer purchase limits, and a virtual waiting room / checkout admission throttle in front of writes; reserve hot-SKU stock atomically with short TTL reservations; commit DB transactions quickly without external calls inside; offload notifications/analytics to async workers via outbox; provide instant graceful out-of-stock responses once stock hits zero.
    - **Test & monitor:** Load-test realistic browse → cart → checkout journeys with hot-SKU contention; monitor DB lock waits, connection pool saturation, queue backlog, and checkout p99 latency.
    </details>

17. **Design inventory across multiple warehouses.**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Stock accuracy is maintained per `(sku_id, warehouse_id)` location, reservations target specific allocatable pools, and fulfilment routing handles split shipments or warehouse stockouts cleanly.
    - **Failure scenario:** A global `product.stock = 5` looks available, but 3 units are in Cairo and 2 in Alexandria—breaking single-box shipping quotes or failing at warehouse pick time.
    - **Database / architecture mechanism:** Model `InventoryBalance(sku_id, warehouse_id, on_hand, reserved)` with `UNIQUE(sku_id, warehouse_id)`, an append-only `StockMovement(sku_id, warehouse_id, delta, reason, ref)` ledger, and an allocation/sourcing service that picks warehouses by customer zone, stock availability, and split-shipment policy. Support `Order 1 --- * Shipment` per warehouse and explicit reallocation/cancel flows if a warehouse reports a pick shortage.
    - **Test & monitor:** Concurrency tests across multiple warehouses + split-shipment integration tests; monitor per-warehouse stockout rates, pick-shortage adjustments, and inventory ageing.
    </details>

18. **Design a payment integration that supports multiple providers.**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Core order/payment domains remain decoupled from any single gateway's quirks while preserving full provider-specific fidelity (signature verification, currencies, capture/void/refund semantics, and settlement matching).
    - **Failure scenario:** Hardcoding Stripe/Paymob response shapes inside order services causes brittle `if provider == ...` sprawl, broken refunds, and subtle webhook bugs when adding a second gateway or local wallet.
    - **Database / architecture mechanism:** Keep canonical internal models (`Payment`, `PaymentAttempt(provider, provider_ref, status)`, `PaymentEvent`, `Refund`) and define an internal `PaymentProviderAdapter` interface (`initiate`, `verify_webhook`, `fetch_status`, `capture`, `refund`). Each provider adapter translates external payloads/statuses into normalized domain events while preserving safe raw diagnostic metadata and per-provider webhook endpoints + secrets.
    - **Test & monitor:** Contract tests with recorded sandbox webhook fixtures per provider; track payment success rate, timeout rate, and reconciliation drift segmented by provider and payment method.
    </details>

19. **Design a reliable order event pipeline.**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Every committed order lifecycle milestone (`OrderConfirmed`, `ShipmentDispatched`, `RefundIssued`) reliably triggers downstream consumers (fulfilment, emails, search/analytics, accounting) without losing or corrupting state.
    - **Failure scenario:** Direct synchronous calls to 5 downstream services slow down checkout and fail partially; direct broker publishes suffer dual-write loss; out-of-order/duplicate deliveries corrupt consumer state.
    - **Database / architecture mechanism:** Write versioned domain events (`event_id`, `event_type`, `aggregate_id`, `occurred_at`, `correlation_id`, `payload`) to a **Transactional Outbox** in the same DB transaction as the order write. Relay via poller (`SKIP LOCKED`) or CDC (Debezium) to broker/Celery topics; consumers deduplicate on `event_id`, handle out-of-order timestamps/versions, and expose a dead-letter + replay mechanism.
    - **Test & monitor:** Failure tests for broker downtime, duplicate delivery, and out-of-order events; monitor outbox lag, consumer lag, DLQ depth, and end-to-end trace latency via `correlation_id`.
    </details>

20. **How would you scale product search?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Customers get fast full-text search, faceted filtering, typo tolerance, and accurate sorting while the relational database remains the authoritative source of truth for prices and stock.
    - **Failure scenario:** Running `ILIKE '%term%'` + multi-attribute joins + facet counts directly on PostgreSQL collapses under catalog/traffic growth, or a stale search index advertises deleted/out-of-stock products without recovery.
    - **Database / architecture mechanism:** Introduce a dedicated search engine (OpenSearch/Elasticsearch) as a **derived read model**. Propagate catalog/price/availability changes asynchronously via outbox + Celery indexing workers (batched), support full zero-downtime reindexing using index aliases, use cursor/`search_after` pagination, and always revalidate final price & stock against PostgreSQL at checkout.
    - **Test & monitor:** Integration tests verifying catalog updates propagate to the index and graceful fallback when the search engine is unavailable; monitor search p95 latency, zero-result rate, and indexing lag.
    </details>

21. **How would you reconcile payments and settlements?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Every internal `CAPTURED` payment, `Refund`, and fee must match the payment provider's transaction log, net settlement batch, and actual bank deposit—with every discrepancy surfaced and resolved.
    - **Failure scenario:** A missed webhook leaves an order `PENDING_PAYMENT` even though the customer was charged; or a silent chargeback/fee mismatch causes accounting books to drift from bank deposits.
    - **Database / architecture mechanism:** Run scheduled reconciliation jobs pulling provider transaction & settlement reports into normalized `ProviderTransaction` / `SettlementBatch` tables, matching against internal `PaymentAttempt` and `Refund` records by `provider_reference`, `amount`, and `currency`. Flag exceptions (`MISSING_INTERNAL`, `MISSING_PROVIDER`, `AMOUNT_MISMATCH`, `UNRECORDED_CHARGEBACK`) into an operational review queue with automated safe repair for missed confirmations and audited manual resolution for finance mismatches.
    - **Test & monitor:** Fixture-based tests covering missed webhooks, partial refunds, fees, and chargebacks; alert daily whenever unmatched reconciliation exceptions exceed zero.
    </details>

22. **How would you identify why paid orders are stuck before fulfilment?**
    <details>
    <summary>Model answer</summary>

    - **Business invariant:** Every order with `payment_status = CAPTURED` must enter fulfilment within a defined SLA—and any exception must be quickly traceable and recoverable by operations.
    - **Failure scenario:** A payment webhook succeeded, or a provider captured funds, yet the warehouse never received the fulfilment job (due to a missed webhook, outbox relay stall, Celery worker crash, inventory allocation error, or invalid shipping address).
    - **Database / architecture mechanism:** Query the stuck-order operational view (`payment_status = 'CAPTURED' AND fulfilment_status = 'UNFULFILLED' AND updated_at < NOW() - INTERVAL '30 minutes'`), then trace one affected `order_id` across structured logs using correlation IDs (`order_id`, `payment_attempt_id`, `provider_reference`, `task_id`). Inspect `PaymentEvent` processing status, `OutboxEvent` pending/failed rows, `StatusHistory`, and Celery dead-letter queues; recover via an idempotent replay/re-enqueue admin action with full audit logging.
    - **Test & monitor:** Alert on count and max age of paid-but-unfulfilled orders, webhook error rates, outbox backlog, and Celery queue age; maintain a documented runbook with safe idempotent recovery scripts.
    </details>

------------------------------------------------------------------------

## 27. How to approach an existing ecommerce codebase

When joining a team, do not start by refactoring the architecture. First
discover the real business flow.

### First-week investigation checklist

-   [ ] Draw the current browse-to-delivery flow.
-   [ ] Identify the source of truth for product, price, stock, order,
    and payment.
-   [ ] Read the order and payment models and their status transitions.
-   [ ] Trace one successful order from API request to delivery.
-   [ ] Trace one failed payment and one cancellation.
-   [ ] Read payment webhook handlers and signature verification.
-   [ ] Find all inventory write paths.
-   [ ] Identify Celery tasks, retries, schedules, and queue
    configuration.
-   [ ] Review database constraints and indexes for critical tables.
-   [ ] Inspect logs, metrics, alerts, and operational dashboards.
-   [ ] Understand how support staff resolve stuck orders.
-   [ ] Run the test suite and identify missing high-risk scenarios.
-   [ ] Read integration documentation and sandbox procedures.
-   [ ] Ask which business rules are documented versus tribal knowledge.

### Questions to ask your team

-   What is the most common production incident?
-   What does the business consider a confirmed order?
-   When is stock reserved and when is it deducted?
-   Is payment authorization separate from capture?
-   What is the source of truth if a webhook and provider lookup
    disagree?
-   How are duplicate callbacks handled?
-   Can orders be split across warehouses?
-   How are partial refunds handled?
-   Which operations can support staff perform?
-   Which jobs are safe to retry?
-   How do we reconcile provider transactions and settlements?
-   What are the highest-volume endpoints and peak traffic periods?

------------------------------------------------------------------------

## 28. What to prioritize given an existing Django/backend foundation

You do not need to relearn backend engineering from zero. Your
highest-value learning is the ecommerce domain and the failure modes
around money, stock, and external integrations.

Suggested priority:

1.  **Order lifecycle and domain modelling:** Understand what each
    status means and who is allowed to change it.
2.  **Inventory concurrency:** Practice transactions, row locks,
    conditional updates, and reservation expiry.
3.  **Payment correctness:** Webhooks, signatures, idempotency, payment
    attempts, refunds, and reconciliation.
4.  **Pricing:** Decimal-safe calculations, discount allocation, taxes,
    and historical snapshots.
5.  **Reliable asynchronous processing:** Celery retries, duplicate
    execution, outbox pattern, and recovery.
6.  **Fulfilment and returns:** Partial shipment, tracking, return
    inspection, and partial refund.
7.  **Operational visibility:** Trace a purchase across API, database,
    worker, provider, and carrier.

Your experience with Django, SQL query optimization, Redis, Celery, and
API development transfers directly. The main adjustment is that
ecommerce correctness is often more important than endpoint speed: a
slightly slower checkout is preferable to charging a customer twice,
overselling stock, or losing a confirmed payment.

------------------------------------------------------------------------

## 29. Reference checklist: before you consider a feature complete

For any ecommerce feature, ask:

### Business correctness

-   What business rule does this implement?
-   What are the allowed and forbidden state transitions?
-   What happens to partial quantities?
-   What happens if the customer retries?

### Data correctness

-   What is the source of truth?
-   Which values need historical snapshots?
-   Which constraints belong in the database?
-   Can concurrent requests violate an invariant?

### Integration reliability

-   Can the external call time out?
-   Can it succeed even if our request times out?
-   Can callbacks be duplicated or delayed?
-   Is there a reconciliation or recovery path?

### Security

-   Who can perform this action?
-   Can one customer access another customer's data?
-   Are secrets and personal data protected?
-   Is the action audited?

### Operations

-   How will we know it failed?
-   Can support investigate it?
-   Can it be retried safely?
-   Is there a manual recovery procedure?

### Testing

-   Is the happy path tested?
-   Are retries and duplicates tested?
-   Are concurrency and partial-failure cases tested?
-   Is the real database engine used for critical transaction tests?

------------------------------------------------------------------------

## 30. Final mental models

Keep these principles in mind as you work:

1.  **The cart is an intention; the order is a record of an agreement.**
2.  **The browser is not authoritative for price, stock, discount,
    payment, or permissions.**
3.  **A payment provider response, webhook, and settlement are different
    pieces of evidence in a payment lifecycle.**
4.  **Every external integration can be slow, unavailable, duplicated,
    delayed, or ambiguous.**
5.  **Retries are normal; idempotency makes retries safe.**
6.  **Inventory is a concurrency problem, not just an integer column.**
7.  **An order, payment, fulfilment, and return have separate
    lifecycles.**
8.  **Historical transactions must preserve the facts that were true
    when they happened.**
9.  **Database constraints and transactions protect business
    invariants.**
10. **Background jobs improve responsiveness, but they introduce
    eventual consistency and recovery responsibilities.**
11. **A modular monolith is often the best starting architecture.**
12. **A feature is not production-ready until it can be observed, tested
    under failure, and recovered operationally.**

If you can explain and implement a reliable flow from product selection
through checkout, payment confirmation, stock allocation, shipment,
return, and refund---including retries and partial failures---you have a
strong foundation for ecommerce backend engineering.
