---
created: 2026-08-17
updated: 2026-08-19
---

# Project Brief: NexStore

## Project Name

NexStore

## Overview

NexStore is an enterprise-grade, N-Layer inventory and e-commerce platform built on .NET 10.
The system exposes a REST API (`NexStore.API`) backed by a layered business/data architecture
(`NexStore.BLL` / `NexStore.DAL` / `NexStore.Common`), consumed today by a Blazor Server storefront
and administration UI (`NexStore.UI`).

This document is the **Product Requirements Document (PRD)** for NexStore. It captures the full
product vision; individual **Intents** (see `memory-bank/intents/`) break this vision into
independently plannable units of work, following the AI-DLC methodology.

## Current State (as of 2026-08-17)

The codebase today implements a working **Product Catalog** vertical slice (Category + Product
CRUD via the API, partial CRUD UI in Blazor). It does **not** yet implement authentication, shopping
cart, checkout/orders, customer accounts, or inventory tracking beyond simple stock quantity fields.
No automated tests exist. See Intent `001-platform-hardening-technical-debt` for the architectural
audit findings that must be resolved as the platform grows, and Intent
`002-product-catalog-management` for the brownfield capture of what's already built.

## Approved Product Vision (2026-08-17 — PRD v1 approved)

A full PRD (formerly `prd-draft.md`, now superseded by this section and the elaborated Intents
below) was drafted and approved, extending NexStore into a complete Enterprise B2C E-commerce
Platform + Admin Inventory Management System. **Non-negotiable constraint carried through every
module below**: zero breaking changes to the existing N-Layer architecture, Blazor SSR routing,
or the already-hardened `Category`/`Product` services/DTOs/UI — all new entity fields are
additive EF Core migrations, never a rewrite.

### Product Modules (approved scope)

| Module | Description | Elaborated In |
|---|---|---|
| 1. Identity & Access Control | ASP.NET Core Identity, RBAC (`Admin`/`Customer`), BFF-hybrid auth (cookie for UI, JWT for API) | Intent `005-identity-and-access-control` |
| 2. Advanced Catalog | `Product` gains `SKU`, `LowStockThreshold`, `IsActive`, `RowVersion`; `Category` gains parent/child (Phase 2); new customer storefront browsing UI | Intent `002-product-catalog-management` |
| 3. Shopping Cart | Account-required, DB-backed cart with stock-aware line items | Intent `003-shopping-cart` |
| 4. Checkout & Order Management | Cart→Order conversion, simulated payment gateway (pluggable), order status lifecycle, order history | Intent `004-order-checkout` |
| 5. Admin Dashboard | Total sales, low-stock alerts, recent orders | Intent `007-admin-dashboard` (new) |

### Approved Decisions (locked in — see each Intent's Decision Log for detail)

1. **Auth transport**: BFF hybrid — Identity cookie for the Blazor Server UI, JWT bearer issued by
   the API, held server-side only (never exposed to the browser).
2. **Guest checkout**: out of scope for V1 — an account is required to add to cart / check out.
3. **Category hierarchy**: single-level parent/child for V1 (not arbitrary-depth trees).
4. **Failed payments**: no `Order` row is persisted on payment failure — only successful payments
   create an Order.
5. **Product deletion**: hard-delete is blocked once a `Product` has any `OrderItem` history;
   `IsActive` (soft-delete/discontinue) is used instead.
6. **SKU strategy**: globally unique, admin-entered string for V1 (no auto-generation).

### Roadmap Phases

| Phase | Scope |
|---|---|
| **Phase 0** (prerequisite) | Intent 001 Stories 005 (global exception handling) and 009 (API consistency/pagination/nullable) — new modules build on the corrected foundation |
| **Phase 1 (MVP)** | Identity/RBAC, Catalog extension (SKU/threshold/IsActive/concurrency) + Customer Storefront browsing, Cart & Checkout (account-required), Order Management core states |
| **Phase 2** | Category hierarchy, Admin Dashboard, order cancellation + restock |
| **Phase 3** | Real payment gateway integration, low-stock email notifications, multi-warehouse inventory |

## Approved Product Vision v2 — NexStore Horizon (2026-08-19 — approved)

A follow-on enterprise architecture and market-strategy proposal, **NexStore Horizon**, was
presented and approved on 2026-08-19. It does not discard PRD v1 above — Identity, Cart, Checkout,
and the Admin Dashboard modules stand — but it fundamentally changes the shape of `Product` and
sets a new strategic direction: NexStore becomes a multi-category, multi-persona e-commerce
platform for the Bangladesh market, competing on curated depth-per-persona ("Persona Kits") rather
than raw catalog breadth. See `memory-bank/standards/decision-index.md`, ADR-005, for the full
decision record.

### Strategic Direction

- **Persona Kits over category breadth**: cross-department curated collections (Cricketer Kit,
  Home Gym Kit, New Parent Kit) are the platform's core differentiator — not an attempt to
  out-breadth Daraz on raw SKU count.
- **First-party inventory through Phase 1/2**: every SKU passes through one quality bar; a
  vetted-seller marketplace (Intent 012) is explicitly deferred to Phase 3, conditional on
  established trust.
- **Bangladesh market fit is non-negotiable, not a polish pass**: Cash on Delivery as a primary
  payment path, mobile wallets (bKash/Nagad/Rocket), Bangla/English/Banglish search and copy, the
  BD address model (Division → District → Upazila), and local courier integration are all Phase 1
  scope (Intent 011).

### New Product Modules (approved scope)

| Module | Description | Elaborated In | Priority |
|---|---|---|---|
| 6. Catalog Restructure | `Product`/`ProductVariant` split; `CategoryAttributeSchema` + `Specifications jsonb` for category-specific dynamic attributes | Intent `008-catalog-variants-and-attributes` (new) | **Phase 1 — top priority, foundational blocker** |
| 7. Advanced Search & Discovery | Dedicated search index (**Meilisearch — decided 2026-08-20**) synced from PostgreSQL; faceted filtering; bilingual query handling | Intent `009-advanced-search-and-discovery` (new) | Phase 2 — **complete 2026-08-20** |
| 8. Persona Kits & Curated Collections | Cross-department curated "Kit" collections; the platform's core differentiator | Intent `010-persona-kits-and-curated-collections` (new) | Phase 1/2 |
| 9. Localization & BD Market Fit | Bangla i18n, BDT formatting, BD address model, COD, mobile wallets, courier integration | Intent `011-localization-and-bd-market-fit` (new) | Phase 1 — **complete 2026-08-19** (mobile wallets/real courier API flagged gaps) |
| 10. Seller/Vendor Marketplace | Vetted third-party sellers, commission, multi-seller order splitting | Intent `012-seller-vendor-marketplace` (new) | Phase 2 — **reclassified from conditional-Phase-3, 2026-08-20**; last in the Phase 2 execution order |
| 11. Reviews & Trust Signals | Ratings, verified-purchase badges, authenticity guarantees | Intent `013-reviews-and-trust-signals` (new) | Phase 2 |
| 12. Notifications & Order Tracking | Real-time (SignalR) admin alerts (new order, low stock) + customer-facing order lifecycle tracking UI | Intent `014-notifications-and-order-tracking` (new, **added 2026-08-20**) | Phase 2 — **full Inception complete 2026-08-20, awaiting sign-off before Construction** |

### New Approved Decisions (locked in 2026-08-19 — see each Intent's Decision Log for detail)

7. **Catalog data model**: `Product` becomes a style-level parent; `ProductVariant` becomes the
   sellable unit (price, stock, the concurrency token). Every existing `Product` row migrates to
   its own default `ProductVariant`; every `ProductId` FK (`CartItem` today, `Order`/`OrderItem`
   once Checkout resumes) retargets to `VariantId`.
8. **Dynamic attributes**: a hybrid relational + `jsonb` model (`CategoryAttributeSchema` +
   `Specifications jsonb`, GIN-indexed) — not full Entity-Attribute-Value tables.
9. **Marketplace model**: first-party inventory only through Phase 1/2; a vetted-seller
   marketplace is Phase 3 and conditional, not a launch feature.
10. **Checkout is complete** (2026-08-19): Intent `004-order-checkout`'s Construction bolt
    (`bolt-001-checkout-1`) resumed Technical Design against Intent 008's `ProductVariant` model and
    finished all 5 DDD Construction Bolt stages, live-verified end to end with no defects.
11. **Admin Dashboard is complete** (2026-08-20): Intent `007-admin-dashboard` shipped both
    bolts (backend API + `/admin/analytics` UI), live-verified end to end with no open defects.
12. **Phase 2 execution order locked in** (2026-08-20, product owner): Intent `009` (Advanced
    Search) → Intent `006` (Inventory Management) → Intent `013` (Reviews & Trust) → Intent `012`
    (Seller/Vendor Marketplace, reclassified out of conditional-Phase-3) → Intent `014`
    (Notifications & Order Tracking, newly added). Intent 009's search engine: **Meilisearch**
    (not OpenSearch/Typesense) — no containerization/CI/CD exists yet, so a single-binary engine
    fits this project's actual operational maturity. Intent 009's catalog sync: a direct
    synchronous call from `ProductService`/`ProductVariantService`'s write paths, not an
    outbox/CDC pipeline — this is a single-instance monolith with no existing message-bus
    infrastructure.
13. **`Product.CreatedAt` gap**: discovered during Intent 009 Inception — `Product` has no
    creation-timestamp column, needed for its "sort by newest" Story. Resolved as a proper EF Core
    migration (not an `Id`-as-proxy workaround), to be added as part of Intent 009 Unit 1's
    Construction.

### Revised Roadmap Phases (supersedes the PRD v1 table above for sequencing purposes)

| Phase | Scope |
|---|---|
| **Phase 1** | Intent 008 (Catalog Restructure — **top priority, in progress next**), Intent 011 (BD Market Fit essentials), Intent 010 (launch Persona Kits) — then **resume** Intent 004 (Checkout) Technical Design |
| **Phase 2** | Intent 007 (Admin Dashboard — **complete 2026-08-20**) → Intent 009 (Advanced Search — **complete 2026-08-20**) → Intent 014 (Notifications & Order Tracking — **re-prioritized ahead of 006 on 2026-08-20**; Inception complete, awaiting Construction sign-off) → Intent 006 (Inventory Management, **explicitly skipped for now, not abandoned**) → Intent 013 (Reviews & Trust) → Intent 012 (Seller/Vendor Marketplace) — also covers Category hierarchy (PRD v1 FR-CAT-3) and order cancellation + restock |
| **Phase 3** | Real payment gateway integration, multi-warehouse inventory |

### Known Bug — Fixed (Phase 0, 2026-08-19)

A live bug was found in `/categories`: rows with empty `Name`/`Description` were reaching the
database because `CategoryCreateDto` had no `[Required]`/`[MaxLength]` validation (unlike
`CategoryUpdateDto`, which has it). **Fixed**: added `[Required][MaxLength(100)]` to
`CategoryCreateDto.Name`; verified live (`POST /api/category` with an empty `Name` now correctly
returns 400; a valid `Name` still returns 201 — no regression). The junk rows plus one
verification-test row were deleted via the real `DELETE /api/category/{id}` endpoint. See Intent
`002-product-catalog-management`'s `inception-log.md` Decision Log for the full record.

## Business Goals

| Goal | Success Metric | Priority |
|------|----------------|----------|
| Enable merchandising staff to manage a product catalog (categories, products, stock) | Staff can create/update/delete catalog data via UI with < 1% error rate | Must |
| Enable customers to browse and purchase products online | End-to-end purchase completion rate tracked; checkout available | Must |
| Provide a secure, auditable, enterprise-grade foundation | Zero plaintext secrets in source; authenticated admin actions; test coverage > 80% on business logic | Must |
| Support growth to real transaction volume | API supports pagination, resilient client calls, horizontal scale-out | Should |

## User Roles & Personas

Four roles interact with NexStore. Permissions map to the `Admin`/`Customer` RBAC roles defined in
`memory-bank/standards/system-architecture.md`'s BFF Hybrid auth section (Intent
`005-customer-accounts-auth`); Operations/Support Staff and Guest are not separate RBAC roles in
V1 — Operations/Support Staff act under the `Admin` role, and Guest is simply the unauthenticated
state.

### Customer

- **Goals**: Find products quickly, understand price/availability, build a cart with confidence,
  check out without friction, track past orders.
- **Permissions (RBAC role: `Customer`)**: Register/log in; browse catalog (also available
  anonymously); add/update/remove own cart items; check out own cart; view own order history/detail
  only (`Order.UserId == currentUserId` enforced server-side). No access to any `Admin`-only
  endpoint or page (catalog mutation, order management, dashboard).
- **Typical workflow**: Browse/search catalog → view product detail → add to cart → adjust cart
  quantities → checkout → view order confirmation → later, check order status in order history.
- **Pain points addressed**: No account previously existed (Intent 005) — customers can now
  persist a cart across devices (Intent 003 FR-3) instead of losing it on session end; stock/price
  changes are surfaced rather than silently honored (Intent 003 FR-4); duplicate double-click
  orders are prevented (Intent 004 FR-4).

### Store Administrator / Merchandiser

- **Goals**: Keep the catalog accurate (categories, products, pricing, stock), avoid overselling
  or stockouts, discontinue products safely without breaking order history.
- **Permissions (RBAC role: `Admin`)**: Full CRUD on categories/products (mutation endpoints
  require `Admin`, per Intent 005 FR-6); manage `SKU`/`LowStockThreshold`/`IsActive` fields (Intent
  002 FR-6); cannot hard-delete a product with order history — must discontinue via `IsActive`
  instead (Intent 002 FR-7).
- **Typical workflow**: Log in → create/update categories and products → set stock levels and
  low-stock thresholds → discontinue (never delete) products once they have order history.
- **Pain points addressed**: Today's catalog UI is Category-only with no Product UI (Intent 002
  FR-4, gap); no concurrency protection exists yet on stock (Intent 002 FR-8) — both are in-scope
  gaps this PRD closes.

### Operations / Support Staff

- **Goals**: Process orders as they move through fulfillment, spot problems (low stock, stuck
  orders) quickly, support customers with order questions.
- **Permissions**: Same RBAC role as Store Administrator (`Admin`) in V1 — there is no separate
  "Operations" role; this persona is a usage pattern within the `Admin` role, not a distinct
  permission set. Uses the admin order-management page (Intent 004 FR-7) and the Admin Dashboard
  (Intent 007 FR-4), not the catalog-editing pages, in typical day-to-day use.
- **Typical workflow**: Check the Admin Dashboard for recent orders/low-stock alerts → open the
  order management page → filter by status → transition orders through their lifecycle
  (`Pending → Processing → Shipped → Delivered`, or `Canceled`).
- **Pain points addressed**: No dashboard existed before Intent 007 — staff had no at-a-glance
  view of store health; order status had no formal lifecycle/transition validation before Intent
  004 FR-5.

### Guest (Anonymous, Browse-Only)

- **Goals**: Evaluate the store without committing to an account — browse products, check prices
  and availability.
- **Permissions**: Anonymous read-only access to the customer storefront and catalog `GET`
  endpoints only (Intent 002 FR-9, Intent 005 FR-6's confirmation that `GET` endpoints stay
  anonymous). Cannot add to cart, check out, or view any order/account data — an account is
  required for cart/checkout (approved decision, no guest checkout in V1).
- **Typical workflow**: Land on the storefront → browse by category → view product detail → hit
  the "Add to Cart" action → prompted to register/log in (Intent 003, Intent 005 FR-3).
- **Pain points addressed**: The storefront browsing UI itself (Intent 002 FR-9) is new — no
  anonymous-readable browsing surface existed before this PRD; it exists specifically so a Guest
  can evaluate the store before creating an account.

## Functional Requirements

The following FRs are synthesized directly from each Intent's `requirements.md` and story files —
no new scope is introduced beyond what is already decided in those artifacts or the Approved
Decisions above. Priorities use the same MoSCoW scale as the Business Goals table. See each
Intent's `requirements.md` for the full non-functional detail and constraints behind each FR.

### Identity & Access (Intent `005-customer-accounts-auth` / Intent 001 Story 006)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-IDENTITY-001 | ASP.NET Core Identity (`ApplicationUser : IdentityUser`) is the sole credential store; no hand-rolled password hashing | Must | Platform |
| FR-IDENTITY-002 | Two roles, `Admin` and `Customer`, seeded at startup; one bootstrap Admin account via data seeding, no self-service path to Admin | Must | Operations |
| FR-IDENTITY-003 | Customers can self-register (email/password) and log in, resulting in the `Customer` role | Must | Customer, Guest |
| FR-IDENTITY-004 | The API issues signed JWT bearer tokens on login, containing role claims | Must | Platform |
| FR-IDENTITY-005 | BFF hybrid auth transport: Identity cookie (HttpOnly/Secure/SameSite=Strict) for the Blazor UI, JWT held server-side only and relayed as a Bearer token to the API — never exposed to the browser | Must | Platform |
| FR-IDENTITY-006 | Every mutating catalog endpoint (`POST`/`PUT`/`DELETE` on `/api/product`, `/api/category`) requires the `Admin` role; `GET` endpoints remain anonymous | Must | Admin |
| FR-IDENTITY-007 | Cart/Order endpoints require authentication (any authenticated user); Dashboard endpoints additionally require `Admin` | Must | Customer, Admin |

**Acceptance Criteria (representative)**:
- **Given** valid credentials, **When** `POST /auth/login` is called, **Then** a signed JWT is
  returned containing the user's role claim(s), and no JWT is ever visible in browser
  storage/cookies — only the Identity auth cookie is.
- **Given** an unauthenticated request to a mutating catalog endpoint, **When** attempted, **Then**
  it returns 401; **given** an authenticated non-Admin request to the same endpoint, **Then** it
  returns 403.

### Catalog (Intent `002-product-catalog-management`)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-CATALOG-001 | Category CRUD via REST API (`GET/POST/PUT/DELETE /api/category[/{id}]`) | Must (done) | Admin |
| FR-CATALOG-002 | Product CRUD via REST API, including `CategoryName` in read responses | Must (done) | Admin |
| FR-CATALOG-003 | Category management UI (list + create) | Must (done) | Admin |
| FR-CATALOG-004 | Product management UI (list, create, update, delete) mirroring the category UI | Must | Admin |
| FR-CATALOG-005 | Repository abstraction (`IProductRepository`/`ICategoryRepository`) so BLL doesn't depend on `NexStoreDbContext` directly | Should | Platform (internal) |
| FR-CATALOG-006 | `Product` gains `SKU` (unique, admin-entered), `LowStockThreshold` (default 5), `IsActive` (default true) as additive columns | Must | Admin |
| FR-CATALOG-007 | Hard-delete is blocked once a `Product` has any `OrderItem` history; `IsActive=false` ("discontinue") is used instead | Must | Admin |
| FR-CATALOG-008 | `Product.RowVersion` concurrency token + atomic conditional stock updates prevent overselling under concurrent checkouts | Must | Platform |
| FR-CATALOG-009 | Public, anonymous-readable customer storefront: product list (filterable by category), product detail, "Add to Cart" entry point | Must | Customer, Guest |

**Acceptance Criteria (representative)**:
- **Given** a product with existing `OrderItem` history, **When** `DELETE /api/product/{id}` is
  called, **Then** it returns a 409/422 error instructing the caller to discontinue (`IsActive =
  false`) instead of hard-deleting.
- **Given** two concurrent requests to purchase the last unit of a product, **When** both submit,
  **Then** exactly one succeeds and one is cleanly rejected — never both succeeding, never a crash.

### Cart (Intent `003-shopping-cart`)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-CART-001 | Add/remove/update cart line items via authenticated API calls | Must | Customer |
| FR-CART-002 | Adding/increasing a line item is soft-validated against current `Product.StockQuantity` | Must | Customer |
| FR-CART-003 | One active, database-backed `Cart` per authenticated user (PostgreSQL, not session-only) | Must | Customer |
| FR-CART-004 | Cart page displays current price/stock per line item and visibly flags drift since the item was added | Should | Customer |

**Acceptance Criteria (representative)**:
- **Given** an authenticated user with no existing cart, **When** they add a product, **Then** a
  `Cart` is created for them and the item is added; logging in from a second device shows the
  same cart contents.
- **Given** a cart line item whose price or stock changed since it was added, **When** the cart
  page loads, **Then** a visible indicator flags the change rather than silently using stale data.

### Checkout & Orders (Intent `004-order-checkout`)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-CHECKOUT-001 | Convert the authenticated user's cart into an immutable `Order` + `OrderItem` rows (snapshotting name/price), then clear the cart | Must | Customer |
| FR-CHECKOUT-002 | Payment is processed through an `IPaymentGateway` interface; V1 ships `SimulatedPaymentGateway` only | Must | Platform |
| FR-CHECKOUT-003 | No `Order`/`OrderItem` rows are created and no stock is touched if payment fails | Must | Platform |
| FR-CHECKOUT-004 | A double-submit/retry of the same checkout attempt (same idempotency key) does not create a duplicate order | Must | Customer, Platform |
| FR-CHECKOUT-005 | `Order.Status` lifecycle (`Pending→Processing→Shipped→Delivered`, `Canceled` from `Pending`/`Processing`) validated against an explicit transition map | Must | Admin |
| FR-CHECKOUT-006 | Customers view their own order history/detail; never another customer's | Must | Customer |
| FR-CHECKOUT-007 | Admins view all orders, filter by status, and transition status | Must | Admin |
| FR-CHECKOUT-008 | Cancellation from `Pending`/`Processing` restocks the order's items atomically (Phase 2) | Should | Admin |

**Acceptance Criteria (representative)**:
- **Given** a non-empty cart and a successful payment, **When** checkout completes, **Then**
  exactly one `Order` with matching `OrderItem` rows is created, stock is atomically decremented,
  and the cart is cleared — all within one transaction.
- **Given** the same idempotency key submitted twice, **When** the second submission arrives,
  **Then** it returns the original result rather than creating a second `Order`.

### Admin Dashboard (Intent `007-admin-dashboard`)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-DASHBOARD-001 | Total Sales: sum of `Order.TotalAmount` for non-`Canceled` orders, filterable by date range (default last 30 days) | Must | Admin |
| FR-DASHBOARD-002 | Low Stock Alerts: `Product` where `StockQuantity <= LowStockThreshold` and `IsActive = true` | Must | Admin |
| FR-DASHBOARD-003 | Recent Orders: last N (default 10), most recent first | Must | Admin |
| FR-DASHBOARD-004 | A single Admin-only page presents all three metrics; non-Admins cannot reach it | Must | Admin |
| FR-DASHBOARD-005 | Background job proactively notifies Admins when a product crosses its low-stock threshold | Could (Phase 2) | Admin |

**Acceptance Criteria (representative)**:
- **Given** the dashboard, **When** loaded, **Then** it lists every active product where
  `StockQuantity <= LowStockThreshold`, excluding discontinued (`IsActive = false`) products.
- **Given** a non-Admin or unauthenticated user, **When** they attempt to reach the dashboard,
  **Then** they are denied (403 at the API; no navigation link surfaced in the UI).

### Inventory (Intent `006-inventory-management`)

| ID | Description | Priority | Role(s) |
|----|--------------|----------|---------|
| FR-INVENTORY-001 | Multi-warehouse stock support (per-warehouse levels, which warehouse fulfills an order) | Should (Phase 3+) | Admin, Operations |

**Note**: stock-decrement concurrency (now `FR-CATALOG-008`) and low-stock alerting (now
`FR-DASHBOARD-002`) were absorbed into the Catalog and Admin Dashboard modules respectively — see
Intent `006-inventory-management`'s `requirements.md` for the absorption record. This module's only
remaining, unelaborated scope is multi-warehouse support.

**Acceptance Criteria (representative)**:
- **Given** the single-warehouse model in place through Phase 1/2, **When** multi-warehouse support
  is eventually elaborated, **Then** it must extend rather than replace `Product.StockQuantity`'s
  existing concurrency-safe update pattern (Intent 002 FR-8).

## Non-Functional Requirements

### Performance

| Requirement | Target |
|---|---|
| API response time (typical CRUD/read endpoints, e.g. `GET /api/product`, `POST /api/cart/items`) | p95 < 300ms at current expected scale; p99 < 800ms |
| API response time (aggregate/reporting queries, Admin Dashboard) | p95 < 1s (Intent 007's own NFR allows revisiting with caching/materialized views only if this becomes a real bottleneck) |
| Blazor Server page load (initial render, SignalR circuit establishment) | Interactive within 1s on a broadband connection; skeleton/loading state shown immediately, never a blank page while the circuit connects |
| Blazor Server interaction latency (button click → UI update round-trip) | < 200ms perceived for simple state changes (aligns with the optimistic-update guidance in `ui-ux-design-system.md` for cart operations) |

### Security

Authentication/authorization and secrets handling are fully specified in Intent
`005-customer-accounts-auth` (BFF hybrid: Identity cookie + server-held JWT, RBAC) and in Intent
`001-platform-hardening-technical-debt`'s hardening findings (`memory-bank/intents/001-platform-hardening-technical-debt/requirements.md`
and `memory-bank/bolts/001-cross-cutting-hardening/`) — not duplicated here. Key carry-forward
rules for all new modules: no secrets in any `appsettings*.json` (`.NET User Secrets`/environment
variables only, per `data-stack.md`); no JWT ever reaches the browser; every mutating/protected
endpoint enforces its role requirement server-side, never only in the UI.

### Scalability

- `NexStore.API` must remain stateless — no in-process session state — so it can scale
  horizontally behind a load balancer; the only server-side session-like state is
  `NexStore.UI`'s Blazor Server circuit (per-connection, expected and inherent to the framework,
  not a scale-out blocker for the API tier).
- Database-backed state (`Cart`, `Order`, etc.) lives in PostgreSQL, not in-memory, specifically so
  any API instance can serve any request (Intent 003 FR-3's cross-device cart persistence depends
  on this).

### Availability

- No formal SLA is defined for V1 (pre-production platform); the working target is standard
  business-hours availability with no scheduled downtime during a checkout/order-placement
  operation once in progress (Intent 004's transactional-checkout requirement is the concrete
  mechanism protecting this).
- Health check endpoint (`/health`, Intent 001 Story 010) reports API and database connectivity so
  availability issues are detectable before they affect users.

### Accessibility

WCAG 2.2 Level AA is the baseline for both the Customer Storefront and Admin Dashboard. Concrete,
component-level accessibility rules (keyboard navigation, focus management around Blazor Server's
SignalR re-renders, color contrast minimums, ARIA labeling, alt-text policy) are specified in the
"Enterprise UI/UX Design Standards" section below and in
`memory-bank/standards/ui-ux-design-system.md` — not duplicated here.

### Browser & Device Support

The Blazor Server storefront and admin UI target:

- **Desktop**: current and previous major versions of Chrome, Edge, Firefox, and Safari (macOS).
- **Mobile**: current major version of Safari on iOS and Chrome on Android — storefront pages must
  be fully usable (not just "not broken") on these; the Admin Dashboard's primary target is
  tablet-landscape and desktop but must remain reachable (with horizontal scroll on dense tables
  where necessary) on mobile per the responsive breakpoints in `ui-ux-design-system.md`.
- No support target for Internet Explorer or any browser without WebSocket support (required for
  Blazor Server's SignalR circuit).

### Observability

Structured logging with correlation IDs is the standing standard from
`memory-bank/standards/coding-standards.md`'s Logging Standards section (Serilog, `information`
level for business events, `error` level with exception context, never logging secrets/PII) —
every new module (Cart, Checkout, Identity, Dashboard) must log its key business events (cart
mutation, order placed, status transition, login/registration) at that same standard, not
introduce a parallel logging approach.

### Data Integrity

Concurrency and idempotency guarantees for the new e-commerce modules are fully specified in two
existing places and intentionally not duplicated here:

- `memory-bank/standards/system-architecture.md`'s "Concurrency & Data Integrity Additions"
  section (`Product.RowVersion`, atomic conditional stock decrement, soft-delete via `IsActive`,
  idempotent checkout, `OrderItem` snapshotting).
- `memory-bank/standards/coding-standards.md`'s "E-Commerce Platform Patterns" section
  (concurrency-safe stock updates, idempotent write operations, soft-delete over hard-delete,
  external integrations behind an interface, point-in-time snapshots).

Every FR above that touches stock, payment, or order state (`FR-CATALOG-008`, `FR-CHECKOUT-002`
through `FR-CHECKOUT-004`) must be implemented per those two documents' patterns, not a
locally-invented alternative.

## Enterprise UI/UX Design Standards

Both the Customer Storefront and the Admin Dashboard must be modern, highly intuitive, responsive,
and enterprise-grade — sharing the same component and design-token foundation while differing in
tone and density: the Storefront is warmer and conversion-focused with generous whitespace; the
Admin Dashboard is denser and task-efficiency-focused. This section is a concrete, ready-to-build
summary; the full detail (complete token values, component-by-component conventions, and the
Bootstrap-5-grounded breakpoint table) lives in
`memory-bank/standards/ui-ux-design-system.md` — a future Unit's frontend work should be built
directly from that file with no further design decisions needed.

**Grounding**: `NexStore.UI` already ships Bootstrap 5 locally
(`wwwroot/lib/bootstrap/dist/css/bootstrap.min.css`) plus a minimal `wwwroot/app.css` override
file, with one shared layout (`MainLayout.razor`/`NavMenu.razor`) used for every page today. This
standard **extends Bootstrap 5** — it introduces a NexStore design-token layer and a
Storefront/Admin layout split on top of it, and does not introduce a second CSS framework.

### Component & Layout Conventions

- Split the current single `MainLayout.razor` into `StorefrontLayout.razor` (top nav + mega-menu +
  live cart badge + account menu) and `AdminLayout.razor` (persistent left sidebar grouped by
  module + breadcrumbs + admin identity/logout top bar).
- `Components/Pages/` for routable pages (grouped by feature area as they grow);
  `Components/Shared/` (new) for reusable presentational components (`ProductCard`,
  `ConfirmDialog`, `ToastHost`, `SkeletonRow`, `EmptyState`, banners); `Components/Layout/` for
  layout shells and navigation chrome only.
- Cross-cutting UI state (current user identity, cart item count badge) is exposed via cascading
  parameters from top-level provider components, not re-fetched independently per component.

### Design Tokens

CSS custom properties layered on top of Bootstrap's own `--bs-*` variables in a new
`wwwroot/css/tokens.css`: color palette (primary/secondary + semantic success/warning/danger/info),
a spacing scale, a typography scale (family/sizes/weights), and border-radius/elevation tokens —
shared names, independently themeable per surface via a `body.ns-storefront`/`body.ns-admin` class
(e.g. `--ns-density-row-padding` and `--ns-color-accent` resolve differently per surface). Full
token values are in `ui-ux-design-system.md`.

### Responsive Breakpoints & Navigation

Breakpoints follow Bootstrap 5's own scale (`sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px, `xxl`
1400px) — no new breakpoint system is introduced. Storefront navigation is top-nav + category
mega-menu + cart badge + account menu, mobile-first down to 320px; Admin navigation is a
persistent left sidebar (collapsing to off-canvas below `lg`) grouped by module, with breadcrumbs
and an admin identity/logout top bar.

### State, Feedback & Validation

Loading states use skeleton placeholders for lists/tables and inline spinners for button actions
(never a full-page blocker past initial load); empty states always show an icon + message + CTA
where actionable; errors map to the `ProblemDetails` standard in `coding-standards.md`'s Error
Handling Patterns section via a dismissible error banner (never a raw exception); successes use
non-blocking toasts, reserving modal confirmation for destructive actions; forms use Blazor
`EditForm` + `DataAnnotationsValidator` with inline validation, matching the existing
`CategoryCreate.razor` pattern.

### Accessibility

WCAG 2.2 AA baseline: full keyboard operability with no keyboard traps; explicit focus
restoration after Blazor Server's SignalR-driven re-renders (a known Blazor Server pitfall — focus
can silently reset to `<body>` after a circuit round-trip); minimum 4.5:1 text contrast (3:1 for
large text/UI boundaries); `aria-label` on icon-only controls and `aria-live="polite"` on
live-updating regions (cart badge, toasts); meaningful `alt` text derived from the product name on
every product image.

### Interaction Patterns

Modal confirmation dialogs are required before any destructive admin action (deleting/deactivating
a product, canceling an order). Cart operations use **optimistic UI updates** with rollback-on-
failure (consistent with Cart's "simple CRUD, no distributed transaction" NFR); checkout
submission and admin order-status transitions use **pessimistic** (wait-for-response) UI, since a
false success there would be actively misleading. Low-stock indicators always pair color with
text (e.g. "Only 2 left") — color alone is never used as the sole signal.

## Target Users

- **Customers**: Browse products by category, add to cart, check out, view order history.
- **Store Administrators / Merchandisers**: Manage categories, products, stock levels, pricing.
- **Operations/Support Staff**: View and manage orders, handle returns (future).

## Scope

### In Scope (Product Roadmap)

| Epic (Intent) | Description | Status |
|---|---|---|
| `001-platform-hardening-technical-debt` | Cross-cutting security, config, and architecture fixes identified in the initial audit | In Progress — Stories 005/009 promoted to Phase 0 prerequisite |
| `002-product-catalog-management` | Category & Product catalog CRUD (backend + admin UI) + SKU/stock-threshold/soft-delete/concurrency + new customer storefront browsing unit | In Progress (brownfield); Story 009 **complete** (`bolt-001-catalog-api-1`); `Product` data model **superseded 2026-08-19** by Intent 008 — Category CRUD unaffected |
| `003-shopping-cart` | Customer-facing cart: add/remove/update line items, DB-backed, account-required | **Complete** (`bolt-001-cart-1`) |
| `004-order-checkout` | Checkout flow, order placement/lifecycle, order history, simulated payment gateway | **Complete 2026-08-19** — `bolt-001-checkout-1` finished all 5 stages, live-verified end to end |
| `005-identity-and-access-control` | Customer registration/login + Admin RBAC; merges the former `005-customer-accounts-auth` with Intent 001 Story 006 | **Complete** (`bolt-001-identity-1`) |
| `006-inventory-management` | Multi-warehouse support only (low-stock alerting and concurrency-safe stock now live in Intent 002/007) | Reduced scope, still Planned (Phase 3+) |
| `007-admin-dashboard` | Total sales, low-stock alerts, recent orders (new) | Elaborated — ready for Construction planning |
| `008-catalog-variants-and-attributes` | **NEW 2026-08-19** — `Product`/`ProductVariant` split, `CategoryAttributeSchema`/`Specifications jsonb` | **Complete 2026-08-19** — `bolt-001-catalog-variants-1` fully built and live-verified; unblocks Intent 004 |
| `009-advanced-search-and-discovery` | **NEW 2026-08-19** — search index, faceted filtering, bilingual query handling | **Complete 2026-08-20** — `014-search-indexing` + `015`/`016-product-search-experience`, all live-verified against a real Meilisearch instance (typo tolerance, bilingual Bangla/Banglish/English matching, faceted filtering, sort, pagination) and a live browser click-through |
| `010-persona-kits-and-curated-collections` | **NEW 2026-08-19** — cross-department curated Kits, the platform's core differentiator | Proposed — Phase 1/2 |
| `011-localization-and-bd-market-fit` | BD address model, COD, courier handoff stub, i18n/BDT infrastructure | **Complete 2026-08-19** — `bolt-001-bd-checkout-essentials-1` + `bolt-002-bangla-i18n-and-currency-1`, both live-verified. Mobile wallets and real courier API integration remain flagged gaps for a future Intent |
| `012-seller-vendor-marketplace` | **NEW 2026-08-19** — vetted third-party seller layer | Proposed — Phase 3, conditional |
| `013-reviews-and-trust-signals` | **NEW 2026-08-19** — ratings, verified-purchase badges, authenticity guarantees | Proposed — Phase 2 |

### Out of Scope (for now)

- Multi-tenant / marketplace (multiple independent sellers) — **revised 2026-08-19**: no longer
  categorically out of scope. A vetted first-party-adjacent marketplace is Intent 012,
  Phase 3, conditional on Phase 1/2 trust establishment. Still out of scope for Phase 1/2.
- Mobile native apps (web-responsive only)
- Third-party marketplace **integrations** (listing on Amazon, eBay, etc. — distinct from
  NexStore hosting its own vendor marketplace, which is Intent 012)

## Success Criteria

- [ ] All Must-priority Functional Requirements across in-scope intents are implemented and tested
- [ ] No critical or high-severity security findings open (see `001-platform-hardening-technical-debt`)
- [ ] Automated test coverage ≥ 80% on `NexStore.BLL`
- [ ] API and UI deployable independently with environment-specific configuration (no hardcoded values)

## Timeline

- **Inception (retroactive)**: 2026-08-17 — this PRD and initial intents
- **Construction**: Ongoing, bolt-by-bolt per intent
- **Launch**: TBD — pending Cart, Checkout, and Auth intents reaching Construction

## Glossary

| Term | Definition |
|---|---|
| Catalog | The set of Categories and Products available for sale |
| Bolt | A focused, hours-to-days AI-DLC construction session scoped to a Unit |
| Intent | A high-level product capability/epic, decomposed into Units and Stories |
