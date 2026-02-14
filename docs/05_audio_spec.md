# 05 Audio Specification

## 1. Requirements
*   **Format:** MP3 or AAC (Web-optimized).
*   **Source:** AI Text-to-Speech (TTS).
*   **Latency:** < 1s start time from click.

## 2. Implementation Strategy (MVP)
*   **Provider:** OpenAI TTS API (Simulated quality is high, "Alloy" or "Onyx" voices).
*   **Trigger:** User manually clicks the "Speaker" icon on a message bubble.
*   **Auto-play:** Disabled by default to allow reading practice first.

## 3. Caching
*   **Strategy:** Browser Cache (IndexedDB or Cache API).
*   **Key:** MD5 hash of the message text.
*   **Reasoning:** Minimizes API costs for repeated plays of the same message in a session.

## 4. Fallback
*   If TTS API fails, UI should show a "visual sound wave" animation that fails gracefully (e.g., toast "Audio unavailable").
