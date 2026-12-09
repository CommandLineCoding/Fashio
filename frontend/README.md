# Fashio Web

The React client. Setup is in the [root README](../README.md#local-development), and the structure and coding rules are in [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md#4-frontend-frontend).

## Common commands

Run these from `frontend/`.

```bash
npm ci               # install dependencies
npm run dev          # http://localhost:5173
npm run lint         # ESLint
npm run format:check # Prettier
npm run build        # production build into dist/
npm run preview      # serve the build
```

## Mock mode and a real API

| Setting | Result |
|---|---|
| No `VITE_API_BASE_URL` | Mock sign-in and sample data. This is what the live demo does |
| `VITE_API_BASE_URL=http://localhost:8000` | Sign-in and registration call the API. It must allow your origin (CORS), which it does not yet |
| `VITE_USE_MOCK_API=true` | Forces mock mode even with an API address |

Put local settings in `.env.local`, which Git ignores. See [.env.example](.env.example).

In mock mode your bag, wishlist, orders and addresses are kept in the browser's `localStorage`. Clear site data to start again.

## Testing the payment step

The card form is a test mode and sends nothing anywhere. `4242 4242 4242 4242` succeeds, `4000 0000 0000 0002` is declined, and any future expiry date and three-digit CVV are accepted.
