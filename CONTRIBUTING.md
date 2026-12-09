# Contributing to Fashio

Thanks for your interest in Fashio! It's a friendly project: a React storefront, a Django API, and plenty left to build between them. You don't need to know both sides to help.

Ways to help:

- Fix a bug or build a feature from the [issue tracker](https://github.com/CommandLineCoding/Fashio/issues)
- Improve the docs ([docs/](docs/), this file, the READMEs)
- Try the [demo](https://fashio.commandlinecoding.in) on your phone and [report bugs](https://github.com/CommandLineCoding/Fashio/issues/new/choose)
- Write tests: there are very few

## Find something to work on

- **New here?** Start with [`good first issue`](https://github.com/CommandLineCoding/Fashio/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).
- **Done a few PRs?** Try [`help wanted`](https://github.com/CommandLineCoding/Fashio/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22).
- **What's next for the project:** the [milestones](https://github.com/CommandLineCoding/Fashio/milestones) group the work. Issue titles start with the layer they touch, such as `[backend/drf]`, `[frontend/react]`, `[database]`, `[devops]` or `[docs]`.

**Claiming an issue:** comment that you'd like to take it, and a maintainer will assign you. If there's no activity for two weeks, we may hand it to someone else. Just comment again if you're still on it.

### Teams

Work is grouped into three clusters so that teams don't collide:

| Cluster | Milestones |
|---|---|
| A: Core and identity | 0 (infrastructure), 1 (authentication), 6 (profiles and history) |
| B: Catalog and vendors | 2 (catalog), 3 (sellers), 7 (navigation and search) |
| C: Commerce and operations | 4 (cart and wishlist), 5 (checkout and orders), 8 (hardening and launch) |

## Set up

You need Git. For the frontend you need Node.js 24 (what CI uses); for the backend, [`uv`](https://github.com/astral-sh/uv), and Podman or Docker for the database.

Fork the repository, then:

```bash
git clone https://github.com/<you>/Fashio.git
cd Fashio
git remote add upstream https://github.com/CommandLineCoding/Fashio.git
cp .env.example .env
```

Then follow [Quick Start](README.md#quick-start-compose-recommended) for the whole stack, or [Local Development](README.md#local-development) for one side.

## Where things live

| Path | What's there |
|---|---|
| [frontend/src/pages/](frontend/src/pages/) | Screens, one per route. [App.jsx](frontend/src/App.jsx) is the route table and a good place to start reading |
| [frontend/src/features/](frontend/src/features/) | Domain code: auth, catalog, cart, checkout, profile, reviews, sellers, notifications, home |
| [frontend/src/components/](frontend/src/components/) | Generic UI shared across features |
| [frontend/src/layouts/](frontend/src/layouts/) | Page shells, header and footer |
| [frontend/src/services/](frontend/src/services/) | API client and mocks |
| [backend/apps/](backend/apps/) | One Django app per domain |
| [backend/config/](backend/config/) | URLs and settings |
| [docs/API_CONTRACTS.md](docs/API_CONTRACTS.md) | REST API reference |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the pieces fit together, and the coding rules |

## Making a change

Never commit directly to `main`.

1. **Branch from the latest `main`**, named `<type>/<short-description>`, e.g. `fix/register-without-email`:

   ```bash
   git fetch upstream
   git checkout -b fix/register-without-email upstream/main
   ```

   Types: `feat`, `fix`, `docs`, `refactor`, `test`, `ci`.

2. **Keep the PR focused** on one issue. Unrelated cleanups go in their own PR.
3. **Write commit messages** as [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`, e.g. `fix(auth): require an email at registration`. Types also include `style`, `perf` and `chore`.
4. **Run the checks** for the part you changed:

   ```bash
   # frontend
   cd frontend
   npm run format:check
   npm run lint
   npm run build

   # backend
   cd backend
   uv run ruff check .
   uv run ruff format --check .
   uv run pytest
   ```

5. **Rebase on `upstream/main`, push to your fork and open a PR into `main`.** Fill in the template and put `Closes #<issue>` in the description. For UI changes, add screenshots, including a phone width.

A maintainer will review it. Small follow-up commits on the same branch are fine; you don't need to squash.

### Frontend changes

- Put domain code in `features/<domain>/`, generic UI in `components/`.
- Layouts must work from 320px wide up to large desktops with no horizontal scrolling.
- Follow the accessibility and performance rules in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#4-frontend-frontend).

### Backend changes

- Use `uv` for everything: `uv sync`, `uv run python manage.py ...`.
- One domain per app under `apps/`.
- Commit the migration Django generates, and never edit a migration that's already merged.
- Update [docs/API_CONTRACTS.md](docs/API_CONTRACTS.md) in the same PR as an API change.

## Questions

Comment on the issue you're working on. No question is too small.

By contributing, you agree that your contributions are licensed under the project's [MIT License](LICENSE), and to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
