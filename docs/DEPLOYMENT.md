# Deploying the frontend

The built React app is served as static assets by a Cloudflare Worker named `fashio`, at [fashio.commandlinecoding.in](https://fashio.commandlinecoding.in). There is no server code.

| File | What it controls |
|---|---|
| [frontend/wrangler.jsonc](../frontend/wrangler.jsonc) | Worker name, custom domain, and the fallback to `index.html` so routes such as `/shop/men` open directly |
| [frontend/public/_headers](../frontend/public/_headers) | Response headers |
| [.github/workflows/frontend-deploy.yml](../.github/workflows/frontend-deploy.yml) | Build, validation and deployment |

## How a deploy happens

Every merge to `main` that touches `frontend/` is built and deployed. Pull requests are built and validated but never deployed, and need no secrets. You can also run **Frontend Deploy** by hand from the Actions tab.

## One-time setup

Needed again only for a new Cloudflare account or repository.

1. The `commandlinecoding.in` zone must be on the same Cloudflare account, with no existing DNS record for `fashio`. The DNS record and certificate are created on the first deploy.
2. Create an API token from the **Edit Cloudflare Workers** template, limited to the account and that zone, and copy the account ID.
3. Add both as repository secrets:

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN     # prompts for the value
   gh secret set CLOUDFLARE_ACCOUNT_ID
   ```

4. Run the **Frontend Deploy** workflow.

Until the secrets exist, the deploy job is skipped and the workflow stays green.

## Connecting a real API

Set the repository variable `VITE_API_BASE_URL` to the API's address and deploy again. The API must allow the site's origin (CORS). Without the variable, the site runs in mock mode.

## Rolling back

In the Cloudflare dashboard, open **Workers & Pages → fashio → Deployments**, then roll back to an earlier version. Revert the commit as well, or the next deploy brings the change back.

## Troubleshooting

**`Invalid format for Authorization header` in the deploy job.** The token secret is not a clean token. Check the value before saving it again (this reads it from the clipboard on Linux):

```bash
T=$(xclip -selection clipboard -o | tr -d '[:space:]')
curl -s https://api.cloudflare.com/client/v4/user/tokens/verify -H "Authorization: Bearer $T"
printf %s "$T" | gh secret set CLOUDFLARE_API_TOKEN; unset T
```

**`ERR_NAME_NOT_RESOLVED` right after the first deploy.** A resolver cached "no such host" from before the record existed. It expires within 30 minutes; switching to another DNS server works immediately.

**The old favicon still shows.** Browsers cache favicons separately; try a private window.

**The deployment list shows 0% traffic.** Requests for static files do not run the Worker, so they are not counted there.
