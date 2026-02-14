import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';
import { MessageOption, Turn } from '../types';

// Zod Schema for validation (Reuse same schema)
const MessageOptionSchema = z.object({
    id: z.string().optional(),
    darija_text: z.string(),
    literal_fr: z.string(),
    clean_fr: z.string(),
    // Allow any string for tone to prevent validation errors on slight hallucinations
    tone: z.union([z.enum(['polite', 'neutral', 'rude', 'response']), z.string()]),
    explanation: z.string().optional(),
    word_mapping: z.array(z.object({
        darija_word: z.string(),
        french_word: z.string(),
        color_id: z.number()
    })).optional()
});

const ResponseSchema = z.object({
    // Allow 1 to 3 options, not strictly 3
    options: z.array(MessageOptionSchema).min(1).max(5)
});

function normalizeTone(tone: string, role: 'partner' | 'user'): MessageOption['tone'] {
    // Preserve strict engine tone contract even if model returns an unexpected label.
    if (tone === 'polite' || tone === 'neutral' || tone === 'rude' || tone === 'response') {
        return tone;
    }
    return role === 'partner' ? 'neutral' : 'response';
}

export class GeminiService {
    private genAI: GoogleGenerativeAI;

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    async generateOptions(history: Turn[], scenario: string, role: 'partner' | 'user'): Promise<MessageOption[]> {
        const systemPrompt = `
      You are a Moroccan Darija tutor simulator.
      Your task is to generate 3 distinct response options for the next turn in a conversation.
      
      Scenario: ${scenario}
      Role to play: ${role === 'partner' ? 'The Interlocutor (Taxi driver, Waiter, etc)' : 'The User (French learner)'}
      Target Audience: French speaker learning Darija.
      
      Rules:
      1. Darija must be in Latin alphabet (Chat Darija).
      2. Provide a "Literal" translation (word-for-word) and a "Clean" translation (meaning).
      3. For "Partner" turns, generate 3 tones: 'polite', 'neutral', 'rude'.
      4. For "User" turns, generate 3 distinctive options (e.g., agreeing, refusing, asking question).
      5. Output pure JSON matching this schema:
      {
        "options": [
            {
                "darija_text": "string",
                "literal_fr": "string",
                "clean_fr": "string",
                "tone": "polite" | "neutral" | "rude" | "response",
                "explanation": "string (optional grammar note)",
                "word_mapping": []
            }
        ]
      }
    `;

        const model = this.genAI.getGenerativeModel({
            model: "gemini-flash-latest", // Verified working alias
            systemInstruction: systemPrompt,
            generationConfig: {
                responseMimeType: "application/json"
            }
        });

        const userContent = JSON.stringify(history.map(t => ({
            role: t.role,
            text: t.options.find(o => o.id === t.selected_option_id)?.darija_text
        })));

        try {
            const result = await model.generateContent(`History: ${userContent}. Generate next options.`);

            const content = result.response.text();
            console.log("Gemini Raw:", content); // Debug

            // Robust JSON extraction
            let cleaned = content;
            // 1. Try to find first { and last }
            const firstBrace = content.indexOf('{');
            const lastBrace = content.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace !== -1) {
                cleaned = content.substring(firstBrace, lastBrace + 1);
            }

            let parsed;
            try {
                parsed = JSON.parse(cleaned);
            } catch (jsonError) {
                console.error("JSON Parse failed on cleaned content:", cleaned);
                throw jsonError;
            }

            // Validate with Zod
            const validated = ResponseSchema.parse(parsed);

            return validated.options.map((opt, idx) => ({
                ...opt,
                id: `${role}-${Date.now()}-${idx}`,
                tone: normalizeTone(opt.tone, role)
            }));
        } catch (e) {
            console.error("Gemini Validation Error", e);
            throw new Error("Failed to parse/validate Gemini response");
        }
    }
}
