# CAPABILITY_MATRIX.md

## Overview
This matrix tracks the granular capabilities of the application and their verification status.

| ID | Capability | Description | Test Coverage | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CAP-000** | **Project Scaffolding** | Repository structure and documentation. | N/A | **DONE** |
| CAP-001 | Scenario Listing | Display accessible scenarios on Home. | `src/__tests__/home.test.tsx` | TODO |
| CAP-002 | Conversation UI | Render chat bubbles for Partner/User. | `src/components/__tests__/MessageBubble.test.tsx` | **DONE** |
| CAP-003 | Translation Toggle | Show/Hide Literal+Clean translations. | `src/components/__tests__/MessageBubble.test.tsx` | **DONE** |
| CAP-004 | Audio Playback | Play TTS on click. | `src/__tests__/audio.test.tsx` | TODO |
| CAP-005 | Turn Logic | Advance from Partner -> User -> Partner. | `src/sim/__tests__/engine.test.ts` | **DONE** |
| CAP-006 | AI Generation | Fetch valid JSON from LLM. | `src/sim/__tests__/llm_contract.test.ts` | **DONE** |
