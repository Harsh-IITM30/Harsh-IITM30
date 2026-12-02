# Mr FOXY — Admin & Backend (Makhana E-commerce Store)

Backend and admin dashboard for the **Mr FOXY** makhana store:
https://mrfoxyclmp.harshdigitalstudio.com

The storefront (33 pre-rendered pages) is in the [mr-foxy-makhana-store](../mr-foxy-makhana-store) folder next to this one. This folder has everything behind it: the API, the database schema and the admin dashboard logic.

## Stack

- **Cloudflare Workers**: the API (`src/worker.js`)
- **Cloudflare D1** (SQLite): orders, customers, visitors, messages, products, stock and settings (`schema.sql`)
- **Cloudflare Pages**: hosts the static storefront, which talks to this API

## What the backend does

| Area | Details |
|---|---|
| Orders | Checkout writes orders append-only; shoppers can't change status or payment fields. Payment status always starts as *pending* |
| Customers | Built automatically from orders and split into **1st-time**, **2nd-time** and **Repeat** (more than two orders) |
| Live visitors | Page-view hits record sessions, device, referrer and country for real-time and daily analytics |
| Messages | Contact-form messages (including bulk-order enquiries) land in the admin inbox |
| Inventory | Products, stock moves ("Add stock", opening stock), low-stock alerts |
| Order tracking | Customers track an order by ID; the admin updates status, courier and tracking number |
| Admin | Single admin sign-in; one `/api/admin/snapshot` call returns every changed collection plus live visitors |

## API

| Method | Path | Access |
|---|---|---|
| GET | `/api/health` | public |
| POST | `/api/login` | public (rate-limited: 8 failed attempts per IP per 15 min) |
| POST | `/api/hit` | public (visitor analytics) |
| POST | `/api/message` | public (contact form) |
| GET | `/api/me` | admin |
| GET | `/api/admin/snapshot` | admin |
| GET | `/api/admin/analytics` | admin |
| GET | `/api/admin/customers` | admin |
| GET | `/api/admin/orders` | admin |
| GET/PUT/DELETE | `/api/doc/:collection/:id` | per-collection rules (public read for products, discounts, settings and tracking; shoppers may only append orders) |
| GET/POST | `/api/coll/:collection` | per-collection rules |

## Security model

- Admin sign-in is checked **on the server** against the `ADMIN_HASH` secret. The server then issues a signed token (HMAC with `TOKEN_SECRET`).
- Every admin route rejects requests without a valid token (`401`).
- CORS only allows the store's own domains (plus optional `EXTRA_ORIGINS`).
- No secrets are stored in this folder. Set them with `wrangler secret put`.

## Folder layout

```
src/worker.js                 Cloudflare Worker: all API routes
schema.sql                    D1 tables and indexes
frontend/api-client.js        storefront connector: same db/user interface, backed by the API (polls every 8 s)
frontend/admin-dashboard.js   admin dashboard extensions: live visitors card, conversion KPIs, messages panel
dev/local-harness.mjs         runs the Worker locally on Node with a SQLite stand-in for D1 (API :8787, site :8788)
wrangler.toml.example         deployment config template
```

`frontend/admin-dashboard.js` has an offline-only login fallback, used when the site is opened as a local file with no backend. Its hash is replaced here with `__OFFLINE_ADMIN_HASH__`. Online, sign-in always goes through `/api/login`.

## Deploy

```bash
wrangler d1 create mrfoxyclmp                 # put the id in wrangler.toml
wrangler d1 execute mrfoxyclmp --remote --file=schema.sql
wrangler secret put TOKEN_SECRET
wrangler secret put ADMIN_HASH
wrangler deploy
```

## Local development

```bash
cd mr-foxy-backend
ADMIN_HASH=<sha256 of "email|password"> node dev/local-harness.mjs   # serves ../mr-foxy-makhana-store
```

---
Built by **Harsh Digital Studio**.
