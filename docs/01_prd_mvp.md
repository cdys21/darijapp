# 01 MVP PRD (Product Requirements Document)

## 1. Product Summary
DarijApp is a web-based conversation simulator for learning Moroccan Darija through scenario-based roleplay. It targets French-speaking beginners.

## 2. Target Platform
*   **Primary:** Mobile-responsive Web App (PWA).
*   **Secondary:** Desktop Web.
*   **Constraint:** Must feel "native" on mobile (touch targets, layout).

## 3. Core Features (Scope)

### 3.1 Scenario Selection
*   **User Story:** As a user, I want to choose a real-life situation to practice.
*   **Requirements:**
    *   Home screen displaying a list/grid of scenarios.
    *   Initial Scenarios: Taxi, Restaurant, Meeting Family.
    *   Visual: Icon + Title (in French) for each scenario.

### 3.2 Conversation Interface
*   **User Story:** As a user, I want to have a turn-based dialogue where I can explore options before committing.
*   **Requirements:**
    *   **Chat View:** bubbles for "Partner" (left) and "User" (right).
    *   **Turn Structure:**
        1.  **Partner Turn (Start):** 3 distinct message options appear (e.g., Polite, Rude, Standard).
        2.  **Exploration:** User clicks a message to reveal:
            *   **Audio Icon:** Plays TTS.
            *   **Literal Translation:** Word-for-word mapping (color-coded).
            *   **Clean Translation:** Natural French meaning.
            *   **Explanation:** Brief grammar/context note.
        3.  **Selection:** User confirms their choice of Partner's message (to "simulate" understanding that specific input).
        4.  **User Turn:** System generates 3 distinct response options for the user.
        5.  **Selection:** User picks one to "say".
    *   **Length:** Fixed at 5 turns per conversation.
    *   **End State:** "Congratulation" screen with option to restart or pick new scenario.

### 3.3 Audio (TTS)
*   **User Story:** As a user, I need to hear the pronunciation to learn correctly.
*   **Requirements:**
    *   Review/Preview audio availability for every message option.
    *   Auto-play on selection (optional setting, off by default for MVP).

### 3.4 AI Content Backend
*   **User Story:** As a user, I want varied conversations so I don't just memorize a script.
*   **Requirements:**
    *   LLM-based generation (OpenAI/Claude).
    *   System prompt enforces:
        *   Darija in French alphabet.
        *   Translations (Literal + Clean).
        *   Context/Grammar notes.
        *   Consistent scenario context.

## 4. Technical Constraints
*   **No Auth:** Local storage for session if needed, no login required.
*   **Offline:** Not required for MVP (AI generation is online).

## 5. Success Metrics
*   **Completion Rate:** % of started conversations that reach the 5-turn completion screen.
