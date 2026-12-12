# dokploy-tag-deploy

## Objective
Deploy release tags through the Dokploy API instead of SSH, keeping the tag-only, CI-gated trigger.

## Scope
- `.github/workflows/deploy.yml`: only the `deploy` job changes; trigger and `validate` untouched.
- `tests/release-workflow.bats`, `docs/deployment.md`.
- Legacy `scripts/deploy-vps.sh` and `scripts/verify-production.sh` stay in place.

## Checklist
- [x] T1 Replace SSH deploy with Dokploy `saveEnvironment` + `deploy` over Tailscale (`curl --connect-to`)
- [x] T2 Verify release via public bundle containing the full SHA (VITE_APP_COMMIT is baked into the JS), then `/healthz`, 15 min timeout
- [x] T3 Update Bats contract tests
- [x] T4 Update deployment docs (flow, secrets, rollback, legacy)

## Route
Inline: single coherent change set, already-understood files.

## Checks
- `npm ci`: exit 0
- `npm run test:scripts`: all Bats tests ok
- `npm test`: 8 files, 45 tests passed
- `actionlint`: not installed; YAML parsed with PyYAML and each step `bash -n` checked
- Not run: real deploy (no VPS/Dokploy contact by design)
