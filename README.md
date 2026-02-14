# DarijApp

DarijApp is a Next.js web app that helps French speakers practice Moroccan Darija through short, turn-based conversation scenarios.

## Prerequisites

- Node.js 20+
- npm 10+

## Run Locally

1. Install dependencies:
   `npm install`
2. Set environment variable (for live AI generation):
   `GEMINI_API_KEY=your_key_here`
3. Start the app:
   `npm run dev`

Open `http://localhost:3000`.

## Validation Commands

- `npm run lint`
- `npm test`
- `npm run build`

## Key Folders

- `src/sim`: Conversation engine and AI integration
- `src/components`: UI interaction components
- `src/app`: Next.js routes and API entry points
- `docs`: Product and architecture documentation

## Notes

- The core flow is a 5-turn conversation.
- Darija content is Latin-script only.
- If AI generation fails, the engine falls back to mock options.
