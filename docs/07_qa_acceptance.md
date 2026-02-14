# 07 QA Acceptance Criteria

## Feature: Scenario Selection
- [ ] **Given** I am on the home screen, **When** I click "Taxi", **Then** the taxi conversation interface loads immediately.
- [ ] **Given** valid scenarios, **Then** all Scenario titles should be in French.

## Feature: Partner Message Interaction
- [ ] **Given** the partner has "spoken" (3 options), **When** I click Option A, **Then** it expands to show translations.
- [ ] **Given** an expanded message, **When** I click it again, **Then** it collapses/hides translations.
- [ ] **Given** an expanded message, **Then** the "Literal" translation words should correspond in color to the Darija words.
- [ ] **Given** an expanded message, **Then** the "Explanation" box should be visible.

## Feature: Audio & Playback
- [ ] **Given** an expanded message, **When** I click the speaker icon, **Then** audio plays within 1 second.
- [ ] **Given** audio is playing, **When** I click another message, **Then** the previous audio stops.

## Feature: Conversation Logic
- [ ] **Given** I have selected a partner message, **When** I confirm, **Then** 3 User Response options are generated.
- [ ] **Given** I am on Turn 5, **When** I complete the turn, **Then** the "Congratulations" screen appears.
- [ ] **Given** the conversation ends, **When** I click "Home", **Then** I return to the scenario list.

## Feature: Mobile Responsiveness
- [ ] **Given** I am on an iPhone (Safari), **Then** text size is readable without zooming.
- [ ] **Given** I am on an iPhone, **Then** buttons are easily tappable (min 44px height).
