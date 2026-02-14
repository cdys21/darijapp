# TEST_STRATEGY.md

## 1. Testing Philosophy
*   **Shift Left:** Write tests for the "Simulation Engine" (pure logic) before UI.
*   **Contract Testing:** Mock the AI responses to ensure the frontend handles all JSON states (valid, error, loading).

## 2. Test Layers

### Level 1: Unit & Logic (Jest/Vitest)
*   **Location:** `src/sim/__tests__/`
*   **Scope:**
    *   State machine transitions.
    *   Data parsing (checking JSON schema from AI).
    *   Audio URL hashing.

### Level 2: Component Tests (React Testing Library)
*   **Location:** `src/components/__tests__/`
*   **Scope:**
    *   Click handlers (Translation toggle).
    *   Accessibility labels.
    *   Snapshot verification of "Literal" color coding.

### Level 3: Integration/E2E
*   **Tool:** Playwright (Future).
*   **Scope:** Full conversation loop from Home -> Congratulation screen.
