# Implementation and verification checklist

Verified locally on November 30, 2026. This file records implemented behavior and executed checks. The final verification section is updated after the release checks.

## Application

| Requirement | Status | Implementation and evidence |
|---|---|---|
| Next.js, React, TypeScript, Tailwind, shadcn-style Radix components, Lucide, Recharts | Complete | App Router UI, typed API client, Button/Dialog, responsive room dashboard |
| PostgreSQL, Prisma, migrations and repeatable seed | Complete | Versioned migrations, Hoàng Yến 24-room seed, separate test database |
| Modular monolith and independent domain pricing | Complete | Route Handler → auth/validation → service → repository → database, pure engine |
| Multi-hotel data isolation and owner onboarding | Complete | Session membership checks, hotel-scoped repositories, composite tenant FKs, owner web creation |
| Secure sessions, password hashing, server-side RBAC | Complete | Argon2id, hashed session tokens, expiring cookies, independent endpoint authorization |
| PII protection, audit, CSRF, rate limits | Complete | AES-GCM + tenant HMAC lookup, masked customer lists, authorized reveal/export, Origin validation, PostgreSQL counters |
| Hoàng Yến categories and tariffs | Complete | Standard, large double, small double, P04; fan/AC belong to each stay; both P04 hourly choices |
| Hourly, daily, overnight, grace and overtime | Complete | Completed-minute arithmetic, hotel timezone, exact boundary unit tests |
| Immutable stay pricing and policy versions | Complete | Full tariff snapshot, currency/timezone, plan/category identity, policy and conversion rule |
| Configurable threshold conversion | Complete | Explicit target plan/type, original check-in basis, disabled by default |
| Floors, categories, facilities and arbitrary bulk room names | Complete | Administration screens and scoped APIs, deactivate/maintenance/cleaning, custom prices |
| Receptionist room dashboard | Complete | Floor/status/category/search filters, list/grid, timestamp-derived states, 15-second refresh |
| Fast check-in with returning and multiple guests | Complete | Existing guest selection or encrypted creation, primary guest, capacity check, server quote |
| Concurrent check-in protection | Complete | Transaction row lock and partial unique index, concurrent integration test |
| Customer search, history, frequent categories and registration export | Complete | Name/phone/identity lookup, visits, invoices, authorized CSV |
| Atomic checkout, invoices and payments | Complete | Stay/room/invoice/payment/audit committed together, idempotent retries and unique stay invoice |
| Discounts, extras, payment methods and configurable debt | Complete | Server permission checks, cash/transfer records, partial collection and later debt collection |
| Printing and invoice history | Complete | Printable immutable invoice information, paginated older invoices |
| Revenue and operational dashboard | Complete | Actual database data, collected vs estimated vs outstanding, trends, rental mix, activities and deadlines |
| Reports and exports | Complete | Local day/week/month/year/custom dates, room/category/type/method filters, CSV and print |
| Historical occupancy after deactivation | Complete | Database-triggered room availability intervals, integration regression test |
| Employee configuration and tenant permissions | Complete | Owner membership provisioning, per-hotel permissions and deactivation |
| Branding, currency and timezone | Complete | Configurable logo, accessible brand color, hotel details, currency and IANA timezone |
| Responsive and keyboard access | Complete | Radix focus-managed dialog, focus styles, mobile navigation, long room name wrapping |
| Docker Compose and deployment documentation | Complete | PostgreSQL healthcheck → migrate → non-root standalone Next.js server, HTTPS proxy example |
| Backup/restore and CI configuration | Complete | Protected custom dump, isolated restore drill, CI checks and browser-test artifacts |

## Independent learning artifact

All 12 modules are implemented in Vietnamese with English terminology, intuition, mechanisms, real-source examples, common mistakes, exercises and quizzes.

| Module | Interactive implementation |
|---|---|
| Web fundamentals | Step-controlled request/response flow |
| Architecture | Clickable layers linked to actual source |
| Relational database | Schema-derived ERD explorer, fields/types/keys, synthetic records and SQL JOIN |
| Multi-tenancy | Two-hotel scope simulation |
| Frontend | Component/state/event flow linked to actual React files |
| Backend | Check-in/checkout request inspector and source viewer |
| Pricing | Actual shared engine, editable tariffs/times, timeline, intermediate values and highlighted code |
| Transactions | Two-receptionist race, lock/wait/commit/conflict steps |
| Security | Session, membership, scope and permission gates |
| Testing | Browser execution of eight actual pricing boundaries and links to project tests |
| Deployment | Clickable Docker/request deployment path and configuration source |
| Source explorer | Project directory groups, syntax highlighting, line commentary, dependencies and callers |

The artifact includes light/dark modes, device-local progress and notes, responsive layout, locally bundled fonts and JavaScript. It opens via file URL with no production data access. Request, SQL and transaction visualizations use synthetic simulation data. Pricing and browser boundary checks execute the project's actual engine.

## Executed verification

- Prisma migration deployed to the isolated local cluster and test database.
- Hoàng Yến seed executed twice without duplicate rooms or users.
- 53 Vitest unit and PostgreSQL integration tests passed before final packaging.
- Five Playwright scenarios passed with Chrome headless, covering full check-in/checkout/invoice flow, auth/RBAC/tenant/CSRF, dynamic rooms, 390px layout and offline course behavior. The course test checks all 12 module layouts at 390px. A separate browser pass confirmed zero external requests and zero uncaught errors across those modules.
- TypeScript, ESLint and production Next.js build passed before final packaging.
- Local custom backup restored into a separate database and verified 24 physical rooms. A separate financial test backup restored 166 rooms, 18 synthetic customers, 23 invoices and 28 payments, and successfully decrypted a synthetic identity record.
- Docker images built, migrations completed and PostgreSQL/web healthchecks succeeded. The final standalone source image was rebuilt successfully. Ten live smoke checks on an isolated PostgreSQL 16 Compose deployment passed, covering login, 24 rooms, cache protection, concurrent check-in, duplicate checkout, room release, masked PII, revenue, malformed JSON and revoked sessions.

## External deployment items

Public domain, HTTPS certificate and remote host configuration require the deployment destination. Local Docker delivery and deployment instructions are included. The CI workflow is supplied and has not been executed on a remote GitHub runner. Official government registration, automatic bank reconciliation and external e-invoice providers require their own authorized integrations.

## Local delivery

- Application runs through Docker Compose at http://127.0.0.1:3000.
- Main delivery volume contains 24 rooms, zero customers and zero invoices at handoff. Smoke transactions were confined to a temporary verification project, which was removed after testing.
- Offline course opens at learning-artifact/index.html or http://127.0.0.1:3000/learn/index.html.
- Reviewed screenshots are included under docs/screenshots.
- Relevant Next.js guides bundled with the installed 16.4.6 package were read and checked against Route Handlers, async cookies, Server/Client Component boundaries and standalone Docker output.

## November 30 follow-up

- Persisted StayCharge records support saving and voiding extras during an active stay. Closing a completed extra form saves it before closing. Room estimates and checkout include saved, unvoided charges.
- Revenue trends use seven daily columns with zero-income days included.
- Selected returning guests have a visible Bỏ chọn khách control.
- 54 unit/integration tests and five browser scenarios passed, including persistence across dialog closure and page reload, voiding before checkout and preventing duplicate charges.
- Fan-to-AC switching uses continuous hourly boundaries and new subsequent-hour rates. Day/night blocks are closed hourly before a manual change, and the new day/night deadline starts at the switch. Immutable pricing-change history, optimistic concurrency and segmented invoices are implemented.
- Mistaken unused customer profiles can be deleted. Customers with historical stays are hidden from the list while their history is retained.
- White background and the separate entry-level PDF are available. The updated PDF contains 214 pages with 34 bookmarks.

## Confirmed manual-switch behavior

The user confirmed a 50,000 VND fan first hour followed by a 20,000 VND AC subsequent hour. Manual changes preserve billed hourly boundaries and grace. Previous day/night periods are settled hourly when changed, with the new day/night deadline anchored at the change instant. StayPricingChange keeps immutable snapshots and the invoice lists all phases, including zero-increment phases. Unused mistaken customer profiles can be removed, while profiles tied to historical stays are hidden with deletedAt. Current verification includes 66 unit/integration checks and six browser workflows.

## Luxury Rose redesign, November 30

- Default floor-based RoomBoard with live one-second elapsed time and local estimates using the shared engine; server refresh every 15 seconds.
- White surfaces, exact requested rose palette, locally bundled Be Vietnam Pro and Lucide, restrained borders and shadows, responsive grid/list and mobile menu.
- Right-side Radix drawer with working check-in, checkout/payment, saved services, tariff change, planned extension and physical room transfer.
- Room transfers choose a new plan and settle the previous phase at confirmation. RoomMove preserves physical history and occupancy; the new room starts an independent hourly cycle. Same-room fan/AC changes retain their existing hourly boundaries.
- Planned extension changes the promised return time without changing the billing deadline. API uses tenant scope, row locks, optimistic concurrency, idempotency and audit.
- Operations and financial analytics are separate. No room/floor/brand or tariff data is hard-coded into the UI.
- 69 pricing/PostgreSQL tests and seven browser workflows pass. TypeScript and ESLint checked. Chrome screenshots reviewed at 1440, 900 and 390 pixels, including room status variants and desktop/mobile drawers. Synthetic screenshots and transactions are confined to the test database.
- Separate entry-level PDF rebuilt from the updated source, including the new design and transfer/extension chapter. Page count and visual verification are recorded at final delivery.
