# Derive the site version from package.json

## Objective
Show the `package.json` version in the footer, build the image with no build args, and stop the GitHub Action from deploying (Dokploy autodeploys on the tag).

## Tasks
- [x] T1 Version logic reads `package.json`; `VITE_APP_VERSION` still wins; commit optional (tests first: RED observed, then GREEN). Route: inline.
- [x] T2 Footer omits the commit when unknown (`src/App.jsx`).
- [x] T3 `Dockerfile` has no ARGs; only the static OCI `source` label remains.
- [x] T4 Workflow renamed `Release check`; `deploy` job removed; tag must equal `package.json` version.
- [x] T5 Bats tests updated to the new contract.
- [x] T6 `docs/deployment.md` rewritten (no `AGENTS.md` in the repo).

## Verification
- `npm ci`: ok
- `npm test`: 8 files, 47 tests passed
- `npm run lint`: clean
- `npm run build`: ok; `dist/assets/index-*.js` contains `ge="1.0.10"`
- `npm run test:scripts`: 42 tests, only the 7 known `deploy-vps.bats` failures (16, 17, 18, 20, 22, 23, 24)
- Docker: the real `Dockerfile` installs arm64 musl bindings and fails on this x64 host (EBADPLATFORM, pre-existing). A copy without that step, built with no build args, serves `ge="1.0.10"` and only the `source` OCI label.

## Notes
- `docs/portfolio/cicd-requirements.md` still describes the old Tailscale deploy (out of the allowed surface).
- Legacy `scripts/deploy-vps.sh` still uses `VERSION`/`VCS_REF` args (unused by CI).
