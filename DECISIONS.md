# DECISIONS.md

## ADR-000: Documentation Architecture
*   **Date:** 2024-05-20
*   **Status:** Accepted
*   **Context:** Need a structured way to manage the creation of DarijApp.
*   **Decision:** Adopt a `docs/` folder with numbered spec files and root-level Governance files (`AGENTS.md`, etc.).
*   **Consequences:** High clarity, slight overhead in maintaining file sync.

## ADR-001: Tech Stack Selection
*   **Date:** 2024-05-20
*   **Status:** Accepted
*   **Context:** MVP needs to be fast, responsive, and web-based.
*   **Decision:** Next.js (Web), Tailwind CSS (Actually Vanilla CSS per System Prompt rules, but for ADR I will adhere to the system prompt constraint so I will state "Vanilla CSS / CSS Modules").
    *   *Correction/Refinement:* The system prompt `web_application_development` says "Avoid using TailwindCSS unless the USER explicitly requests it". The user did NOT request it. So I will write "Vanilla CSS / CSS Modules" here.
