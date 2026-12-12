# Deploy the portfolio from a release tag

Pushing a semantic-version tag such as `v1.2.3` deploys that exact commit through Dokploy, only after deployment-script tests, application tests, lint, and the production build pass. The tag must point to the current `main` tip. Dokploy autodeploy-on-push is intentionally OFF: production changes only on tags.

## Release path

1. Push the approved commit to `main` and wait for CI to pass.
2. Create an annotated semantic-version tag on that exact commit.
3. Push the tag.
4. Follow the `Deploy production tag` workflow and verify the production environment URL.

```bash
git switch main
git pull --ff-only
git tag -a v1.2.3 -m "Release v1.2.3"
git push origin v1.2.3
```

## How the deploy works

The `deploy` job:

1. Joins the tailnet as an ephemeral `tag:ci` node and pings the VPS.
2. Reaches the private Dokploy API at `http://dokploy.ivansevill.internal` via `curl --connect-to` against the VPS Tailscale address (no DNS needed).
3. Calls `application.saveEnvironment` to set the Docker build args `VERSION=<tag>`, `VCS_REF=<full sha>` and `SOURCE_URL`.
4. Calls `application.deploy`; Dokploy builds the repository `Dockerfile` from `main` and serves it through the Cloudflare Tunnel.
5. Polls `https://ivansevill.com` for up to 15 minutes until the JavaScript bundle contains the full release SHA (the build bakes `VITE_APP_COMMIT` into the footer commit link), then checks `/healthz`. The job fails with an error annotation if the commit never appears.

The workflow rejects malformed tags, tags that do not point to the current `origin/main`, and failed validation.

## One-time setup

### Tailscale

Create a Tailscale OAuth client with writable `auth_keys` scope and permission to create ephemeral nodes tagged `tag:ci`. The tailnet policy must allow `tag:ci` to reach the VPS on TCP port 80 (Nginx Proxy Manager, which routes the Dokploy host name).

### Secrets and variable

Store these repository or `Production` environment values:

| Name | Kind | Value |
|---|---|---|
| `TS_OAUTH_CLIENT_ID` | secret | Tailscale OAuth client ID |
| `TS_OAUTH_SECRET` | secret | Tailscale OAuth client secret |
| `VPS_TAILNET_HOST` | secret | VPS Tailscale address |
| `DOKPLOY_API_KEY` | secret | Dokploy API key (sent as `x-api-key`) |
| `DOKPLOY_APPLICATION_ID` | variable | Dokploy application ID of `portfolio` |

The old `VPS_SSH_KEY`, `VPS_SSH_KNOWN_HOSTS`, `VPS_SSH_USER` and `VPS_SSH_HOST` secrets are no longer used and can be deleted.

### GitHub environment

The repository already has a GitHub environment named `Production`. The workflow associates every release with that environment and `https://ivansevill.com`. Do not add required reviewers if tags should deploy without a manual approval step.

## Rollback

- Redeploy the previous release: re-run the `Deploy production tag` workflow for the previous tag. This only works if that tag still points at the `origin/main` tip, so otherwise use the next option.
- Or, in the Dokploy panel (reachable over Tailscale), open the `portfolio` application, go to its deployments and redeploy the previous successful deployment.

## Legacy scripts

`scripts/deploy-vps.sh` and `scripts/verify-production.sh` (SSH and Docker Compose based) are legacy. CI no longer uses them; they remain in the repository for reference and will be removed later.
