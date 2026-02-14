# 03 Content Specification

## 1. Language Rules

### 1.1 Darija Script
*   **Rule:** All Darija text must be written in the **Latin alphabet**.
*   **Style:** "Chat usage" / French phonetic approximation (e.g., "ch" for "sh" sound, "ou" for "u").
*   **Numbers:** Use numbers for specific sounds if common (7 = ح, 3 = ع, 9 = ق), but prefer phonetic text if less ambiguous for a French beginner:
    *   *Example:* "Sabah lkhir" instead of "Sba7 lkhir" ONLY IF it aids readability, otherwise stick to standard Moroccan chat integers for 7/3/9 as they are ubiquitous. 
    *   *Decision:* For MVP, standard Chat Darija (using 3, 7, 9) is acceptable as it's the "real" way people text, but we must provide the pronunciation in audio.

### 1.2 Translation Layer
Every Darija message must have two companion translations:
1.  **Literal Translation:**
    *   Word-for-word mapping.
    *   **Visuals:** Color-coded matching. If "Nti" (You - Fem) is Blue, "Tu" (You) in French is Blue.
2.  **Clean Translation:**
    *   Natural, idiomatic French.
    *   What the sentence *actually* means in context.

### 1.3 Tone & Style
*   **Variety:** The partner should exhibit different temperaments.
*   **Taxonomy:**
    *   **Polite/Formal:** "Respectful stranger" (e.g., "Sahit a khoya").
    *   **Standard/Neutral:** "Casual acquaintance" (e.g., "Labas?").
    *   **Rude/Direct:** "Impatient/Aggressive" (e.g., "Malek?").

## 2. Educational Content
*   **Grammar/Context Note:** A short blurb accompanying the translation.
    *   *Example:* "Note: 'Mal mok' is extremely aggressive. Literally asks 'what is wrong with your mother', but means 'what is your problem'. Avoid using this."

## 3. Data Structure (Interface)
```typescript
interface MessageOption {
  darija_text: string;      // "Fin ghada?"
  literal_fr: string;       // "Où allante?"
  clean_fr: string;         // "Tu vas où?"
  audio_url: string;        // Path to TTS file
  tone_tag: 'polite' | 'neutral' | 'rude';
  explanation: string;      // "Ghada is feminine participle for going."
  word_mapping: {           // For color coding
    darija_word: string;
    french_word: string;
    color_id: number;
  }[];
}
```
