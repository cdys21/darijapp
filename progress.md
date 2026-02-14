# Progress Log

## 2024-05-20 (Initialization)
*   [x] Established `docs/` structure.
*   [x] Created MVP PRD and Content Specs.
*   [x] Initialized Governance (AGENTS.md, WORK_CLAIMS.md, etc.).
*   [x] Defined Capability Matrix for MVP.

## 2026-02-14 (Walking Skeleton)
*   [x] Initialized Next.js project.
*   [x] Implemented `src/sim` Conversation Engine (CAP-005).
*   [x] Implemented `src/components` UI (CAP-002, CAP-003).
*   [x] Wired up "Taxi" Scenario (Hardcoded).
*   [x] Verified with Unit Tests (`engine.test.ts`, `MessageBubble.test.tsx`).

## 2026-02-14 (Intelligence - Gemini)
*   [x] Switched provider from OpenAI to **Google Gemini** (Free Tier).
*   [x] Implemented `GeminiService` using `@google/generative-ai`.
*   [x] Configured strict JSON schema prompting for Gemini Flash 1.5.
*   [x] Verified integration with Contract Tests (`llm_contract.test.ts`).
*   [x] Added TailwindCSS support.

## 2026-02-14 (Stability + Toolchain)
*   [x] Added ESLint flat config for ESLint 9/Next 16 compatibility.
*   [x] Updated `lint` script to use `eslint .`.
*   [x] Removed Google font fetch dependency from app layout to make build deterministic in restricted environments.
*   [x] Added missing `README.md`.
*   [x] Added missing `docs/DECISIONS.md` referenced by startup protocol.

## 2026-02-14 (Gemini Reliability Hardening)
*   [x] Improved Gemini JSON extraction to handle fenced JSON, arrays, and nested wrappers.
*   [x] Added normalization for alternate model field names (e.g. `darija`/`text`, `clean`/`translation`, `literal`).
*   [x] Reduced client-side error severity on API failures to fallback cleanly without console error overlays.
*   [x] Expanded LLM contract tests to protect variant response formats.
