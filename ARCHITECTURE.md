# Fashio Architecture

This document explains how the Fashio monorepo is organised and the rules both halves of the codebase follow. It describes what exists today; planned work is tracked in the GitHub milestones. For workflow rules (branches, commits, PRs) see [CONTRIBUTING.md](CONTRIBUTING.md).

## 1. System overview

```text
 Browser ──► React SPA (Vite, :5173) ──HTTP/JSON──► Django REST API (:8000) ──► PostgreSQL (:5432)
                                                     └─ JWT auth (simplejwt)
                                                     └─ Google OAuth (code flow)
```

| Layer    | Stack                                                                    |
| -------- | ------------------------------------------------------------------------ |
| Frontend | React 19, Vite, React Router, Redux Toolkit, React Hook Form, Zod, Axios |
| Backend  | Django 5, Django REST Framework, simplejwt, django-cors-headers, `uv`    |
| Database | PostgreSQL 16                                                            |
| Tooling  | Docker/Podman Compose, GitHub Actions (frontend and backend CI)          |

The two apps are decoupled: the frontend only talks to the backend over HTTP, and each has its own CI workflow, dependency manifest and Dockerfile.

## 2. Repository layout

```text
.
├── backend/            Django REST API (managed with uv)
├── frontend/           React single-page app (Vite)
├── compose.yaml        db + migration + backend + frontend for local development
├── .env.example        copy to .env; ports, database and OAuth settings
├── .github/            CI workflows, issue templates, pull request template
├── ARCHITECTURE.md     this file
└── CONTRIBUTING.md     contribution workflow and standards
```

## 3. Backend (`backend/`)

```text
backend/
├── config/
│   ├── urls.py             root URL router
│   └── settings/           base.py, local.py, production.py
├── apps/                   one Django app per business domain
│   ├── authentication/     register, login, Google OAuth, user profile record
│   ├── catalog/            products and categories        (planned, Milestone 2)
│   ├── sellers/            vendor profiles                (planned, Milestone 3)
│   ├── orders/             cart, checkout, orders         (planned, Milestones 4-5)
│   └── profiles/           addresses, reviews, history    (planned, Milestone 6)
├── tests/                  pytest suite
└── pyproject.toml          dependencies and ruff configuration
```

Rules:

- **Always use `uv`** (`uv sync`, `uv run python manage.py ...`, `uv run pytest`).
- **One domain per app** under `apps/`. Apps own their models, serializers, views and `urls.py`; the root `config/urls.py` only `include()`s them.
- **Settings are split** by environment (`base`, `local`, `production`). Secrets and host-specific values come from environment variables; nothing sensitive is committed. See `.env.example`.
- **Quality gate:** `ruff check .`, `ruff format --check .` and `pytest` must pass (enforced by `backend-ci.yml`).

### API conventions

- Endpoints are grouped by domain under `/api/<domain>/` (for example `/api/auth/register/`, `/api/auth/login/`). A version prefix such as `/api/v1/` is referenced by some planned issues and has not been introduced yet; whoever introduces it must apply it to every route at once.
- Request and response bodies are JSON with `snake_case` field names.
- Successful responses use an envelope:

  ```json
  { "success": true, "data": { "tokens": { "access_token": "...", "refresh_token": "..." }, "user": { "id": "...", "username": "..." } } }
  ```

- Validation failures use DRF's standard error body (`400` with field errors); authentication failures use `401`.
- Authentication is JWT based: login and register return an `access_token` and a `refresh_token`. Clients send the access token as `Authorization: Bearer <token>`.
- Social login uses the OAuth authorization-code flow: `GET /api/auth/<provider>/` redirects to the provider and `GET /api/auth/<provider>/callback/` completes the exchange. Only Google is implemented today.
- Business rules (price snapshotting, stock checks, order state changes) live in the backend. The frontend never computes anything it is not allowed to trust.

## 4. Frontend (`frontend/`)

```text
frontend/src/
├── components/     generic, reusable primitives (Logo, brand icons, Modal, ScrollSlider, FormAlert)
├── features/       domain code: components, store slices, utils and data per domain
│   ├── auth/       auth slice, schemas, protected route, social login and password components
│   ├── catalog/    product data, filtering/sorting, product card, grid, filters, gallery
│   ├── cart/       bag and wishlist slices, selectors, cart drawer, cart rows and summary
│   ├── checkout/   orders slice, order status helpers, checkout steps and payment widgets
│   ├── profile/    saved addresses slice, address form and card, inline-editable fields
│   ├── reviews/    reviews slice, rating components, review list and write-a-review modal
│   ├── sellers/    seller directory, seller card and products-by-seller grid
│   ├── notifications/ toast slice, `useToast` hook and the global `Toaster`
│   └── home/       landing page sections, content and hooks
├── hooks/          shared hooks (useDialog: focus trap, Escape, scroll lock for dialogs)
├── layouts/        page shells: MainLayout, AuthLayout, AccountLayout, Navbar, Footer
├── pages/          route views that compose features and layouts (pages/account/* for the dashboard)
├── services/       API interaction layer (Axios instance with token refresh, auth and payment services)
├── store/          Redux store setup; combines the feature reducers and persists them to localStorage
├── utils/          framework-agnostic helpers shared across features
├── styles/         global CSS (layout, home, auth, pages) on top of index.css tokens
├── App.jsx         route table
└── main.jsx        entry point (Redux Provider)
```

Rules:

- **Where code goes:** generic UI in `components/`; anything that knows about a domain (products, bag, orders, auth) in `features/<domain>/`; route-level composition in `pages/`. A feature must not import from `pages/`.
- **State:** Redux Toolkit slices live inside their feature and are registered in `store/index.js`. Auth, bag, wishlist, orders, addresses and reviews are persisted to `localStorage` so the shopping flow survives a reload; UI-only state (such as the cart drawer) is not.
- **Forms:** React Hook Form with Zod schemas.
- **API client:** all HTTP goes through `services/api.js`. With `VITE_API_BASE_URL` unset (or `VITE_USE_MOCK_API=true`) the services fall back to local mocks so the UI stays demoable without a backend.
- **Feedback and errors:** call `useToast()` (`toast.success/error/info`) to confirm actions; `Toaster` is mounted once in `App.jsx`. Pages render inside `RouteErrorBoundary` (see `components/ErrorBoundary.jsx`), so a render error replaces the page, not the header and footer.
- **Dialogs and drawers:** build them on `components/Modal` or `hooks/useDialog` so focus handling, Escape and scroll locking stay consistent.
- **Performance:** every page in `pages/` is loaded with `React.lazy` in `App.jsx` and wrapped in `Suspense` by the layouts. Placeholder photos come from `utils/image.js` as WebP; give every `<img>` `width`/`height`, `loading="lazy"` (except the hero and the main product image, which use `fetchPriority="high"`) and, for large images, a `srcSet`.
- **Accessibility:** use `--brand` only for fills that carry white text and for non-text accents, `--brand-dark` for brand-coloured text, and `--success-text` for green text so contrast stays at 4.5:1 or better. Pages need exactly one `<h1>`, labelled inputs, named buttons and links, and click targets of at least 24px.
- **Styling:** plain CSS using the design tokens declared in `src/index.css` (`--brand`, `--ink`, `--line`, ...). Reuse existing classes (`.btn`, `.input`, `.panel`, `.chip-off`) before adding new ones. Layouts must work from 320px up with no horizontal scroll: grid tracks use `minmax(0, 1fr)`.
- **Lint rules to know:** the React Compiler ESLint rules reject impure calls (`Date.now()`) and ref reads during render. Keep such code in `utils/` or inside event handlers.
- **Quality gate:** `npm run lint`, `npm run format:check` and `npm run build` must pass (enforced by `frontend-ci.yml`).

### Current data status

The storefront runs on placeholder data (`features/catalog/data/catalog.js`) and client-side bag, wishlist and order state until the catalog, cart and orders APIs exist. Replace these modules with `services/` calls as the backend milestones land; components should not need to change.

## 5. Local development

```bash
cp .env.example .env
docker compose up --build      # or: podman compose up --build
```

| Service    | URL                     |
| ---------- | ----------------------- |
| Frontend   | `http://localhost:5173` |
| Backend    | `http://localhost:8000` |
| PostgreSQL | `localhost:5432`        |

## 6. Continuous integration

| Workflow          | Runs                                                       |
| ----------------- | ---------------------------------------------------------- |
| `backend-ci.yml`  | `uv sync --frozen`, `ruff check`, `ruff format --check`, `pytest` against Postgres 16 |
| `frontend-ci.yml` | `npm ci`, `npm run format:check`, `npm run lint`, `npm run build` |
| `frontend-deploy.yml` | builds the frontend and validates the Cloudflare config; on `main` it also deploys |

A pull request is mergeable only when the relevant workflow is green.

## 7. Frontend hosting (Cloudflare Workers)

The built SPA is served as static assets by a Cloudflare Worker named `fashio` (`frontend/wrangler.jsonc`). Unknown paths return `index.html`, so client-side routes can be opened directly; response headers come from `frontend/public/_headers`. `frontend-deploy.yml` deploys on every push to `main` that touches `frontend/`, and can also be run by hand from the Actions tab.

One-time setup by a repository admin:

1. The `commandlinecoding.in` zone must be on the same Cloudflare account, with no existing DNS record for `fashio`.
2. Create an API token from the **Edit Cloudflare Workers** template, limited to your account and the `commandlinecoding.in` zone, and copy the account ID.
3. Add both as repository secrets. Each command prompts for the value, so it never lands in shell history:

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN
   gh secret set CLOUDFLARE_ACCOUNT_ID
   ```

4. Run the **Frontend Deploy** workflow (or push to `main`). The site appears at `https://fashio.commandlinecoding.in` (the certificate can take a few minutes the first time).

Until the secrets exist the deploy job is skipped and the workflow stays green. The hosted site uses mock sign-in, payments and data unless you set the repository variable `VITE_API_BASE_URL`; pointing it at a real API also requires that API to allow the site's origin (CORS).
