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
- [ ] **T2 — Improve mobile and desktop navigation.** Remove scroll interception between sections; ensure the mobile menu remains reachable in short viewports and the project dialog has an accessible touch-sized close control and safe-area spacing. Route: delegated direct (multiple non-trivial files plus preparation). Checks: relevant RED/GREEN Vitest where runnable, `npm test`, `npm run lint`, `npm run build`; viewport and interaction checks if browser tooling is available. Commit: pending.
- [ ] **T3 — Clarify landing content and case-study access.** Preserve verified professional facts, align education translations and labels, and make the case-study action explicit on project cards. Route: delegated direct (multiple non-trivial files plus preparation). Checks: relevant RED/GREEN Vitest where runnable, `npm test`, `npm run lint`, `npm run build`; validate Spanish/English content. Commit: pending.

## Progress and delivery

- Branch: `feat/profile-readme-landing`; branch point and initial review boundary: `210401a784e210eb7d369c73ed79bfd12896f63c`.
- Estimated authored changes: approximately 360–420 lines across three coherent work units (advisory estimate, not a cap). Running committed authored count: 84. Delivery strategy: `ask-on-risk`; if the forecast or observed branch exceeds approximately 400 before a subsequent commit, resolve the chain choice before that commit.
- Receipt-driven development: global on at exploration time. Assess each committed unit against its boundary, and follow only native returned review transitions when due.
- Next: implement T2 with focused test-first checks when applicable; the first reviewed boundary is now `3493adec0887`.
