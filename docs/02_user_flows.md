# 02 User Flows

## Flow 1: Scenario Selection
1.  **Start:** User opens valid URL.
2.  **View:** Home screen loads list of scenarios (Taxi, Restaurant, Family).
3.  **Action:** User taps "Taxi".
4.  **System:** Initializes new conversation session with AI backend.
5.  **Transition:** Navigate to **Conversation View**.

## Flow 2: The Conversation Loop (1 Turn)

### Phase A: Partner Speaks (Input)
1.  **View:** 3 "Partner" message bubbles appear (greyed out or distinct style).
2.  **Action:** User taps Message A.
3.  **View update:** Message A expands/activates.
    *   Reveals: Audio button, Literal Translation (Color-coded), Natural Translation, Context Note.
4.  **Action:** User taps Audio button. -> **System:** Plays TTS.
5.  **Action:** User taps Message B. -> **View update:** Message A collapses/deactivates, Message B expands.
6.  **Decision:** User taps "Select/Confirm" on Message B.
7.  **System:** Records Message B as the chosen context.

### Phase B: User Responds (Output)
1.  **View:** 3 "User" response options appear.
2.  **Action:** User taps Option 1 to preview (similar translation/audio logic applies if we want to help user pronounce it before sending).
3.  **Decision:** User taps "Send" on Option 1.
4.  **View:** Message posted to chat history.
5.  **System:** Submits history to AI to generate next Partner options.

## Flow 3: Session End
1.  **Condition:** Turn count reaches 5.
2.  **View:** Conversation ends.
3.  **View:** "Congratulations" specific overlay/modal.
4.  **Action:** User taps "Home".
5.  **Transition:** Navigate to **Home Screen**.
