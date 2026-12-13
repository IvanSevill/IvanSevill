# Release and deploy the portfolio

Production deploys through Dokploy autodeploy. Pushing a semantic-version tag such as `v1.2.3` makes GitHub send a `push` event to Dokploy through the GitHub App webhook (`https://webhook.ivansevill.com/api/deploy/github`). Dokploy then clones `main` with `git clone --depth 1` and builds the repository `Dockerfile` with no build arguments.

The GitHub Action in `.github/workflows/deploy.yml` (`Release check`) is only a check. It does **not** deploy and does **not** gate the deploy: Dokploy deploys the tag even if the check fails.

## Release path

Dokploy builds the tip of `main`, so tags must be created on the tip of `main`.

1. Merge the approved change to `main` and wait for CI to pass.
2. Update your local `main` to that exact tip.
3. Run `npm version patch` (or `minor` / `major`). It bumps `package.json` and `package-lock.json`, commits, and creates the tag `vX.Y.Z`.
4. Push the commit and the tag together.
5. Verify `https://ivansevill.com`: the footer shows the new version.

```bash
git switch main
git pull --ff-only
npm version patch
git push --follow-tags
```

`npm version` creates an annotated tag when run in a normal git repository, so `--follow-tags` pushes it with the version commit.

## Where the version comes from

The footer version is read from `package.json` at build time (`src/version.js`), so the image needs no build arguments and the commit hash is not shown. `VITE_APP_VERSION` and `VITE_APP_COMMIT` remain optional overrides for local builds; when `VITE_APP_COMMIT` is unset the footer simply omits the commit.

## What the Release check verifies

On every `v*.*.*` tag the workflow:

1. Rejects malformed tags and tags that are not the current `origin/main` tip.
2. Fails when the tag (without the leading `v`) differs from the `package.json` version.
3. Runs script tests, application tests, lint and the production build.

A failed check means the release is inconsistent; fix it (and redeploy if needed) even though Dokploy has already started building.

## Rollback

In the Dokploy panel, open the `portfolio` application, go to its deployments and redeploy the previous successful deployment.

## Legacy scripts

`scripts/deploy-vps.sh` and `scripts/verify-production.sh` (SSH and Docker Compose based) are legacy. CI no longer uses them; they remain in the repository for reference and will be removed later.
