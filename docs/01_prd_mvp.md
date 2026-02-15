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
    *   Home screen displaying a list/grid of scenarios. Scenarios have action verbs.
    *   Initial Scenarios related to ordering taxi, ordering food at restaurant, negotiating at sook.
    *   Visual: Icon + Title (in French) for each scenario.

### 3.2 Conversation Interface
*   **User Story:** As a user, I want to have a turn-based dialogue where I can explore options before committing.
*   **Requirements:**
    *   **Chat View:** bubbles for the main character of the scenario (left, taxi driver, waitress...) and user (right).
    *   **Turn Structure:**
        1.  **Main character Turn (Start):** 3 distinct message options appear (e.g., Polite, Rude, Standard, funny).
        2.  **Exploration:** User clicks a message to reveal:
            *   **Audio Icon:** to hear it.
            *   **Literal Translation:** Word-for-word mapping (color-coded or lines linking moroccan word to french literal equivalent).
            *   **Clean Translation:** Natural French meaning.
            *   **Explanation:** Brief grammar/context note explaining intuition behind the word.
        3.  **Selection:** User confirms their choice of main character's message (to "simulate" understanding that specific input).
        4.  **User Turn:** System generates 3 distinct response options to that selected message for the user.
        5.  Same logic of exploration is applied to the 3 new options.
    *   **Length:** Fixed at 10 turns per conversation.
    *   **End State:** "Congratulation" screen with option to restart or pick new scenario.

### 3.3 Audio
*   **User Story:** As a user, I need to hear the pronunciation to learn correctly.
*   **Requirements:**
    *   Review/Preview audio availability for every message option.
    *   Auto-play on selection (optional setting, off by default for MVP).

### 3.4 AI Content Backend
*   **User Story:** As a user, I want varied conversations so I don't memorize a script.
*   **Requirements:**
    *   LLM-based generation.
    *   System prompt enforces:
        *   Darija in French alphabet with 3, 9, 7 , 5 for sounds that don't exist in french.
        *   Translations (Literal + Clean).
        *   Context/Grammar notes.
        *   Consistent scenario context.

## 4. Technical Constraints
*   **No Auth:** Local storage for session if needed, no login required.
*   **Offline:** Not required for MVP (AI generation is online).

## 5. Success Metrics
*   **Completion Rate:** % of started conversations that reach the 5-turn completion screen.
