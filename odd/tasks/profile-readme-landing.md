# Profile README and responsive landing

## Objective and problem

Make the GitHub profile README a concise entry point to verifiable work, while making the existing bilingual portfolio landing easier to read, navigate, and use on desktop and mobile. The current README emphasizes social badges and an undifferentiated skills list; the website already contains substantial content but has scripted section scrolling, small mobile dialog controls, and some untranslated education text.

## Authorized scope and constraints

- Update this repository's profile `README.md` and the existing landing only; preserve the current visual identity and existing project routes.
- Use only facts and URLs verified in the repository. Do not invent job availability, outcomes, role claims, credentials, or new project links.
- Do not deploy, push, create a PR, or change the GitHub profile remotely.
- Default artifact language: English for README and technical text; keep the existing Spanish/English site translations consistent.
- Evidence: public GitHub profile READMEs from [simonw](https://github.com/simonw/simonw), [anuraghazra](https://github.com/anuraghazra/anuraghazra), [abhisheknaiidu](https://github.com/abhisheknaiidu/abhisheknaiidu), and [sindresorhus](https://github.com/sindresorhus/sindresorhus). Adapt their clarity and direct links, not their copy, images, or popularity metrics.

## Plan and acceptance

- [x] **T1 — Rewrite the profile README.** Leads with a verified introduction, four selected project links, portfolio and direct email in single-column Markdown. Route: delegated direct (reading prepares a write). No meaningful deterministic RED for passive documentation. `git diff --check -- README.md`, Markdown structure/contact assertions, and the four project-route/source-link consistency check passed; external URL availability not checked. Work-unit commit: `3493adec0887` (`docs(profile): make README a direct portfolio entry point`). Native assessment: passive, `review_due=false`; reviewed boundary advanced to this commit.
- [x] **T2 — Improve mobile and desktop navigation.** Removed gesture interception, retained hash anchors, made the short-viewport menu scrollable, and added a 44 px dialog close target and safe-area spacing. Route: delegated direct (multiple non-trivial files plus preparation). Gesture test observed RED then GREEN; CSS geometry has no runnable browser RED. `npm test` (33), `npm run lint`, `npm run build`, and `git diff --check` passed; device/zoom visual checks unavailable. Work-unit commit: `49f977770eec` (`fix(landing): restore native scrolling and mobile navigation`). Native assessment: medium, `review_due=false` (`under_budget`); this slice remains pending against `3493adec0887`.
- [x] **T3 — Clarify landing content and case-study access.** Aligned education translations and labels, grounded hero text in verified work, and added visible case-study links to five project cards. Route: delegated direct (multiple non-trivial files plus preparation). Focused tests observed RED (6) then GREEN (6); full `npm test` (39), `npm run lint`, `npm run build`, and `git diff --check` passed. Browser viewport checks unavailable. Work-unit commit: `fc832296b5c3` (`feat(landing): clarify bilingual education and project discovery`). Native assessment against pending slice: medium, `review_due=false` (`under_budget`, 318 net changed lines); no candidate review started.

## Progress and delivery

- Branch: `feat/profile-readme-landing`; branch point and initial review boundary: `210401a784e210eb7d369c73ed79bfd12896f63c`.
- Estimated authored changes: approximately 360–420 lines across three coherent work units (advisory estimate, not a cap). Running committed authored count: 406 (84 + 174 + 148), excluding the final progress record. Delivery strategy: `ask-on-risk`; user chose chain strategy `feature-branch-chain`. Planned review slices: README commit `3493adec0887` first, then dependent landing commits `49f977770eec` and `fc832296b5c3` (net 318 changed lines against their common boundary). No tracker/child PRs were created; separate user authorization is required.
- Receipt-driven development: global on at exploration time. Assess each committed unit against its boundary, and follow only native returned review transitions when due.
- A separately added untracked `AGENTS.md` is outside this feature and excluded by the native assessment's exact inventory; leave it untouched. Deployment is tag-only on the current `main` tip; no push or tag is authorized.
- Next: validate desktop/mobile viewports, zoom, and dialog focus in a real browser before publishing. The medium landing slice remains `under_budget` for native review, not approved or declined; ordinary repository policy governs any later delivery.
