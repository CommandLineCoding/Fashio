[![Frontend Tests](https://github.com/CommandLineCoding/Fashio/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/CommandLineCoding/Fashio/actions/workflows/frontend-ci.yml)
[![Backend CI](https://github.com/CommandLineCoding/Fashio/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/CommandLineCoding/Fashio/actions/workflows/backend-ci.yml)
[![Frontend Deploy](https://github.com/CommandLineCoding/Fashio/actions/workflows/frontend-deploy.yml/badge.svg)](https://github.com/CommandLineCoding/Fashio/actions/workflows/frontend-deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

---

# Fashio

Fashio is an open-source fashion marketplace built with React and Django REST Framework. The storefront covers browsing, search, filtering, product pages, sellers, wishlist, bag, checkout, reviews and an account area. The API behind it is at an early stage: accounts and sign-in work, and the catalog, cart and order services are still being built.

<img src="frontend/public/favicon.svg" width="120" height="120" alt="Fashio logo">

**Live demo:** [fashio.commandlinecoding.in](https://fashio.commandlinecoding.in)

> The demo runs entirely in your browser with sample data. Any email and password signs you in, no payment is taken, and nothing you type is sent to a server. Don't use a real password or card number.

## Screenshots

Photos are random placeholders until real product images exist.

<table>
<tr><td align="center" valign="top"><img src="docs/screenshots/desktop-home.webp" width="420" alt="Home page"><br><sub>Home</sub></td><td align="center" valign="top"><img src="docs/screenshots/desktop-shop.webp" width="420" alt="Shop page with filters"><br><sub>Shop with filters and sorting</sub></td></tr>
<tr><td align="center" valign="top"><img src="docs/screenshots/desktop-product.webp" width="420" alt="Product page"><br><sub>Product page</sub></td><td align="center" valign="top"><img src="docs/screenshots/desktop-checkout.webp" width="420" alt="Checkout payment step"><br><sub>Checkout, test mode</sub></td></tr>
</table>

<table>
<tr><td align="center" valign="top"><img src="docs/screenshots/phone-home.webp" width="190" alt="Home page on a phone"><br><sub>Home</sub></td><td align="center" valign="top"><img src="docs/screenshots/phone-menu.webp" width="190" alt="Menu drawer on a phone"><br><sub>Menu</sub></td><td align="center" valign="top"><img src="docs/screenshots/phone-product.webp" width="190" alt="Product page on a phone"><br><sub>Product</sub></td><td align="center" valign="top"><img src="docs/screenshots/phone-bag.webp" width="190" alt="Bag on a phone"><br><sub>Bag</sub></td></tr>
</table>

## Features

- **Catalog:** category, price, colour, brand and discount filters, seven sort orders, and filters kept in the URL so a view can be shared.
- **Search:** debounced autocomplete for products, categories and brands, usable with the keyboard.
- **Product pages:** image gallery with zoom, size picker, ratings breakdown, reviews and similar products.
- **Sellers:** public seller pages and a landing page for becoming a seller.
- **Wishlist and bag:** a slide-in cart drawer, quantity controls and save for later. Both survive a reload.
- **Checkout:** address, review and payment steps. Payment is a clearly labelled test mode that never stores card details.
- **Account:** profile editing, saved addresses, order history with order details and cancellation.
- **Sign-in:** the API registers and logs in users. The website uses mock sign-in until the API can be called from a browser, and Google sign-in is [not finished](#known-limitations).
- **Every screen size:** phone, tablet and desktop layouts, a menu drawer on smaller screens, and keyboard and screen reader support.

Catalog, cart, orders, reviews and seller data are sample data in the browser until their APIs exist.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Redux Toolkit, React Hook Form, Zod, Axios |
| Backend | Python 3.12, Django 5, Django REST Framework, simplejwt, `uv` |
| Database | PostgreSQL 16 |
| CI/CD | GitHub Actions, Docker or Podman Compose, Cloudflare Workers |

## Quick Start (Compose, recommended)

[compose.yaml](compose.yaml) starts PostgreSQL, applies the migrations, then runs the API and the frontend with live reload.

```bash
git clone https://github.com/CommandLineCoding/Fashio.git
cd Fashio

cp .env.example .env
# The API does not send CORS headers yet, so run the UI on sample data
echo "VITE_USE_MOCK_API=true" > frontend/.env.local

podman-compose up -d --build
# or: docker compose up -d --build
```

| Service | Address |
|---|---|
| Frontend | `http://localhost:5173` |
| API | `http://localhost:8000/api/` |
| PostgreSQL | `localhost:5432` |

Check that the API answers:

```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H 'Content-Type: application/json' \
  -d '{"username":"asha_01","email":"asha@example.com","password":"a-long-passphrase"}'
```

Stop everything with `podman-compose down` (add `-v` to delete the database too).

These steps are tested with Podman. `compose.yaml` uses `userns_mode: keep-id`, a Podman option; if Docker rejects it, remove those lines.

## Local Development

### Frontend only

You don't need the backend to work on the UI. Without `VITE_API_BASE_URL`, the app uses built-in mock sign-in and sample data.

```bash
cd frontend
npm ci
npm run dev
```

See [frontend/README.md](frontend/README.md) for how the client is structured.

### Backend without Compose

You need [`uv`](https://github.com/astral-sh/uv) and a PostgreSQL 16 server whose database and user match your `.env`.

```bash
cp .env.example .env        # from the repository root
cd backend
export POSTGRES_HOST=localhost   # .env points at the Compose service name "db"
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
```

See [backend/README.md](backend/README.md) for the app layout.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | Database name and credentials | `fashio_db`, `fashio_user`, in `.env.example` |
| `POSTGRES_HOST`, `POSTGRES_PORT` | Database address | `db`, `5432` |
| `BACKEND_PORT`, `FRONTEND_PORT` | Host ports used by Compose | `8000`, `5173` |
| `SECRET_KEY` | Signs Django sessions and the JWTs. **Set it** for anything shared: the local settings fall back to a public value | public development key |
| `ALLOWED_HOSTS` | Comma-separated hosts, production settings only | empty |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth credentials | none |
| `GOOGLE_REDIRECT_URI` | Google OAuth callback URL. The code reads `_URI`, while `.env.example` and `compose.yaml` currently set `GOOGLE_REDIRECT_URL` | none |
| `JWT_SECRET`, `GITHUB_*` | Present in `.env.example` but not read by the code yet | none |
| `VITE_API_BASE_URL` | API address used by the frontend. Compose sets it | empty (mock mode) |
| `VITE_USE_MOCK_API` | `true` forces mock mode even when the API address is set | `false` |

## API

See the [API documentation](docs/API_CONTRACTS.md) for request bodies, validation rules and responses.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register/` | Create an account and receive a token pair |
| `POST` | `/api/auth/login/` | Log in and receive a token pair |
| `GET` | `/api/auth/google/` | Start Google sign-in |
| `GET` | `/api/auth/google/callback/` | Google OAuth callback |

## Testing

```bash
cd frontend
npm run format:check
npm run lint
npm run build
```

```bash
cd backend
uv run ruff check .
uv run ruff format --check .
uv run pytest
```

Neither side has meaningful automated tests yet. Adding them is a good way to contribute.

### CI/CD

| Workflow | Trigger | What it does |
|---|---|---|
| [frontend-ci.yml](.github/workflows/frontend-ci.yml) | Every push and PR | Format check, lint and build |
| [backend-ci.yml](.github/workflows/backend-ci.yml) | Pushes and PRs touching `backend/` | Ruff lint and format check, then pytest with PostgreSQL |
| [frontend-deploy.yml](.github/workflows/frontend-deploy.yml) | PRs and `main`, touching `frontend/` | Builds and validates; on `main` deploys to Cloudflare |

## Deployment

The frontend is deployed to Cloudflare Workers on every merge to `main`. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for setup and troubleshooting. The backend has no hosted deployment yet.

## Project Structure

```
Fashio/
├── .github/                  # Issue forms, PR template and GitHub Actions workflows
├── backend/                  # Django REST API (see backend/README.md)
│   ├── apps/                 # One Django app per domain
│   ├── config/               # URLs and settings (base, local, production)
│   ├── tests/
│   └── Dockerfile
├── frontend/                 # React client (see frontend/README.md)
│   ├── public/
│   ├── src/
│   ├── wrangler.jsonc        # Cloudflare hosting config
│   └── Dockerfile
├── docs/
│   ├── API_CONTRACTS.md      # REST API reference
│   ├── ARCHITECTURE.md       # How the pieces fit together
│   ├── DEPLOYMENT.md         # Frontend hosting
│   └── screenshots/
├── compose.yaml              # PostgreSQL, migrations, API and frontend for development
├── .env.example              # Environment variable template
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## Known limitations

- The API has no CORS configuration, so a browser on another origin cannot call it yet.
- Tokens are issued, but protected endpoints would not accept them: the default authentication class is still DRF's `TokenAuthentication`. There is no token refresh or password reset endpoint.
- Google sign-in is unfinished: the redirect URI variable is misnamed in `.env.example`, and the callback returns the Google profile without creating an account. GitHub sign-in is not implemented.
- Registering without an email, or calling an endpoint without its trailing slash, returns a server error.

## Contributing

Contributions are welcome, from first-time contributors too. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, how to claim an issue and how to open a PR.

- New here? Pick a [`good first issue`](https://github.com/CommandLineCoding/Fashio/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).
- See what's planned in the [milestones](https://github.com/CommandLineCoding/Fashio/milestones).

Please also read the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security issue, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Contributors

Thanks to everyone who has built Fashio so far: [mrsumanbiswas](https://github.com/mrsumanbiswas), [jettysaivarun](https://github.com/jettysaivarun) and [Golden-Eagle07](https://github.com/Golden-Eagle07). The full list is on the [contributors page](https://github.com/CommandLineCoding/Fashio/graphs/contributors).

## License

Fashio is licensed under the MIT License. See [LICENSE](LICENSE) for details.
