# 06 Technical Architecture

## 1. High-Level Stack
*   **Frontend Framework:** Next.js (React).
*   **Styling:** Vanilla CSS / CSS Modules (Premium, responsive design).
*   **Hosting:** Vercel (recommended for Next.js).
*   **AI orchestration:** Server-side API routes (Next.js API).

## 2. Data Flow
1.  **Client:** Stores `conversation_history` in React State.
2.  **Server (API):** Middleware to protect API keys.
3.  **LLM:** Stateless processing via **Google Gemini 1.5 Flash**. Recieves `[system_prompt, ...history]`, returns `json`.

## 3. Data Model (TypeScript Interfaces)

### Session
```typescript
type ConversationId = string;

interface Session {
  id: ConversationId;
  scenario: 'taxi' | 'restaurant' | 'family';
  turns: Turn[];
  status: 'active' | 'completed';
}
```

### Turn
```typescript
interface Turn {
  id: string;
  role: 'partner' | 'user';
  selected_option_id: string; // The ID of the message actually chosen
  options: MessageOption[];   // The 3 choices presented at this step
}
```

## 4. Security
*   **API Keys:** Stored in Environment Variables (`.env.local`). Never exposed to client.
*   **Rate Limiting:** Basic instruction to implement rate limiting on the API route to prevent abuse.
