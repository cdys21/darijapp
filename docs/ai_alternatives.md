# AI Provider Alternatives

## 1. OpenAI (Current)
*   **Status:** Partially Implemented.
*   **Cost:** Pay-as-you-go (~$5 for MVP testing).
*   **Note:** **ChatGPT Plus ($20/mo) does NOT cover API usage.** API keys are billed separately.
*   **Pros:** Best instruction following, reliable JSON mode.
*   **Cons:** Not free.

## 2. Google Gemini API (Recommended Free Option)
*   **Cost:** **Free Tier** (Gemini 1.5 Flash) is generous (15 RPM, 1M TPM).
*   **Pros:**
    *   Excellent "JSON Mode" (critical for our structured app).
    *   Fast latency.
    *   Free for prototyping.
*   **Cons:** Data usage policy on free tier (data may be used to train models).

## 3. Hugging Face Inference API
*   **Cost:** Free tier available.
*   **Pros:** Access to open models (Llama 3, Mistral).
*   **Cons:**
    *   **JSON Reliability:** Harder to force strict JSON output on smaller open models without complex parsing logic.
    *   **Rate Limits:** Free tier can be slow or queued during peak times.
    *   **Setup:** Might require `LangChain` or custom parsing to handle "chatty" responses.

## Recommendation
Switch to **Google Gemini API** for Phase 2. It offers the stability of OpenAI (JSON mode, Instruction following) but with a sustainable free tier for the MVP.
