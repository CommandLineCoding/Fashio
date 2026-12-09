# Fashio API

The Django REST Framework backend. Setup is in the [root README](../README.md#local-development); endpoints are in [docs/API_CONTRACTS.md](../docs/API_CONTRACTS.md).

## Layout

```
backend/
├── apps/
│   ├── authentication/   # register, login, Google OAuth, user profile record
│   ├── catalog/          # scaffolded, not implemented
│   ├── orders/           # scaffolded, not implemented
│   ├── profiles/         # scaffolded, not implemented
│   └── sellers/          # scaffolded, not implemented
├── config/
│   ├── urls.py           # root router
│   └── settings/         # base.py, local.py, production.py
├── tests/
├── manage.py             # uses config.settings.local by default
└── pyproject.toml        # dependencies, ruff and pytest configuration
```

## Common commands

Run these from `backend/`.

```bash
uv sync                                  # install dependencies
uv run python manage.py migrate          # apply migrations
uv run python manage.py makemigrations   # after changing a model
uv run python manage.py runserver        # http://127.0.0.1:8000
uv run ruff check .                      # lint
uv run ruff format .                     # format
uv run pytest                            # tests
```

## Adding an app's endpoints

1. Write the models, serializers and views inside the app.
2. Add the app to `INSTALLED_APPS` in `config/settings/base.py`.
3. Include its `urls.py` from `config/urls.py` under `/api/<domain>/`.
4. Document the endpoints in `docs/API_CONTRACTS.md`.
