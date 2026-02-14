# DECISIONS.md

## ADR-000: Documentation Architecture
- **Date:** 2024-05-20
- **Status:** Accepted
- **Context:** Need a structured way to manage the creation of DarijApp.
- **Decision:** Adopt a `docs/` folder with numbered spec files and root-level governance files (`AGENTS.md`, etc.).
- **Consequences:** High clarity, slight overhead in maintaining file sync.

## ADR-001: Tech Stack Selection
- **Date:** 2024-05-20
- **Status:** Accepted
- **Context:** MVP needs to be fast, responsive, and web-based.
- **Decision:** Use Next.js for web delivery and CSS-based styling for UI implementation.
- **Consequences:** Fast iteration with clear deployment path.

## ADR-002: Build/Lint Reliability Baseline
- **Date:** 2026-02-14
- **Status:** Accepted
- **Context:** The project failed `npm run lint` with Next 16 + ESLint 9 default behavior, and production build failed in restricted/offline environments due to `next/font/google` network fetch.
- **Decision:** Use ESLint flat config (`eslint.config.mjs`) with `eslint-config-next` and remove runtime/build dependency on Google Fonts by using a local CSS font stack.
- **Consequences:** `lint`/`build` are deterministic in local and CI-like restricted environments, with no external font fetch requirement.
