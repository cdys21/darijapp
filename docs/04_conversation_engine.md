# 04 Conversation Engine

## 1. Turn Logic
*   **Max Turns:** 5 (Partner -> User -> Partner -> User -> Partner -> End).
*   **State Machine:**
    1.  `INIT`: Load Scenario context.
    2.  `PARTNER_TURN`: Generate 3 options.
    3.  `USER_WAIT`: Wait for user selection.
    4.  `USER_TURN`: Generate 3 options based on selection.
    5.  `PARTNER_WAIT`: Wait for user to "send".
    6.  `CHECK_LIMIT`: If turn < 5, Goto 2. Else, Goto `END`.
    7.  `END`: Show success.

## 2. Branching Strategy
*   **Dynamic generation:** The conversation is not a pre-written tree. It is a "rolling window" generation.
*   **Context Window:** The AI must know:
    *   The Scenario (Taxi).
    *   The History (What was explicitly selected).
    *   The Current Turn Number.

## 3. Response Generation (LLM System Prompt Specs)
*   **Role:** You are a Moroccan Darija tutor simulator.
*   **Task:** Generate 3 distinct response options for the next turn.
*   **Constraints:**
    *   Keep it short (beginner level).
    *   Reference the previous message.
    *   Provide valid JSON output matching the content spec.

## 4. Error Handling
*   **Retry:** If LLM output is malformed JSON, auto-retry (max 3 times).
*   **Fallback:** If offline or API fail, load a "Static Fallback" conversation (hardcoded) to prevent app crash.
