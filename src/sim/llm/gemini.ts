import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';
import { MessageOption, Turn } from '../types';

const ToneSchema = z.enum(['polite', 'neutral', 'rude', 'response']);

// Zod schema for normalized options returned by the service.
const MessageOptionSchema = z.object({
    id: z.string().optional(),
    darija_text: z.string(),
    literal_fr: z.string(),
    clean_fr: z.string(),
    tone: ToneSchema,
    explanation: z.string().optional(),
    word_mapping: z.array(z.object({
        darija_word: z.string(),
        french_word: z.string(),
        color_id: z.number()
    })).optional()
});

const ResponseSchema = z.object({
    // Allow 1 to 5 options so we can truncate noisy outputs safely.
    options: z.array(MessageOptionSchema).min(1).max(5)
});

function normalizeTone(tone: string, role: 'partner' | 'user'): MessageOption['tone'] {
    // Preserve strict engine tone contract even if model returns an unexpected label.
    if (tone === 'polite' || tone === 'neutral' || tone === 'rude' || tone === 'response') {
        return tone;
    }
    return role === 'partner' ? 'neutral' : 'response';
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asNonEmptyString(value: unknown): string | undefined {
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
}

function pickFirstString(source: Record<string, unknown>, keys: string[]): string | undefined {
    for (const key of keys) {
        const value = asNonEmptyString(source[key]);
        if (value) return value;
    }
    return undefined;
}

function extractJsonCandidate(content: string): string {
    const trimmed = content.trim();
    if (!trimmed) return trimmed;

    if (trimmed.startsWith('```')) {
        const withoutOpeningFence = trimmed.replace(/^```(?:json)?\s*/i, '');
        const withoutClosingFence = withoutOpeningFence.replace(/\s*```$/, '');
        if (withoutClosingFence.trim()) return withoutClosingFence.trim();
    }

    const firstObject = trimmed.indexOf('{');
    const firstArray = trimmed.indexOf('[');
    const hasObject = firstObject !== -1;
    const hasArray = firstArray !== -1;
    if (!hasObject && !hasArray) return trimmed;

    const start = hasObject && hasArray ? Math.min(firstObject, firstArray) : hasObject ? firstObject : firstArray;
    const opening = trimmed[start];
    const closing = opening === '[' ? ']' : '}';
    const end = trimmed.lastIndexOf(closing);
    if (end === -1) return trimmed.slice(start);
    return trimmed.slice(start, end + 1);
}

function looksLikeOptionArray(items: Record<string, unknown>[]): boolean {
    return items.some((item) =>
        [
            'darija_text',
            'darija',
            'text',
            'message',
            'phrase',
            'literal_fr',
            'literal',
            'clean_fr',
            'clean',
            'translation',
            'meaning',
        ].some((key) => typeof item[key] === 'string')
    );
}

function findOptionArray(value: unknown, depth = 0): Record<string, unknown>[] | null {
    if (depth > 5 || value == null) return null;

    if (Array.isArray(value)) {
        const records = value.filter(isRecord);
        if (records.length > 0 && looksLikeOptionArray(records)) {
            return records;
        }

        for (const entry of value) {
            const nested = findOptionArray(entry, depth + 1);
            if (nested) return nested;
        }
        return null;
    }

    if (!isRecord(value)) return null;

    const priorityKeys = ['options', 'responses', 'choices', 'candidates', 'items', 'data', 'result'];
    for (const key of priorityKeys) {
        if (key in value) {
            const nested = findOptionArray(value[key], depth + 1);
            if (nested) return nested;
        }
    }

    for (const nestedValue of Object.values(value)) {
        const nested = findOptionArray(nestedValue, depth + 1);
        if (nested) return nested;
    }

    return null;
}

function normalizeWordMapping(value: unknown): MessageOption['word_mapping'] | undefined {
    if (!Array.isArray(value)) return undefined;

    const normalized = value
        .filter(isRecord)
        .map((entry) => {
            const darija_word = asNonEmptyString(entry.darija_word);
            const french_word = asNonEmptyString(entry.french_word);
            const rawColor = entry.color_id;
            const parsedColor = typeof rawColor === 'number'
                ? rawColor
                : typeof rawColor === 'string'
                    ? Number.parseInt(rawColor, 10)
                    : NaN;

            if (!darija_word || !french_word || Number.isNaN(parsedColor)) return null;
            return { darija_word, french_word, color_id: parsedColor };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    return normalized.length > 0 ? normalized : undefined;
}

function normalizeOption(
    raw: Record<string, unknown>,
    role: 'partner' | 'user'
): Omit<MessageOption, 'id'> | null {
    const darija_text = pickFirstString(raw, [
        'darija_text',
        'darija',
        'text',
        'message',
        'utterance',
        'phrase',
    ]);

    if (!darija_text) return null;

    const literalCandidate = pickFirstString(raw, [
        'literal_fr',
        'literal',
        'literal_translation',
        'word_for_word',
        'fr_literal',
    ]);

    const cleanCandidate = pickFirstString(raw, [
        'clean_fr',
        'clean',
        'translation',
        'meaning',
        'fr',
        'french',
        'fr_clean',
    ]);

    const toneCandidate = pickFirstString(raw, ['tone', 'register', 'style']) ?? '';
    const explanation = pickFirstString(raw, ['explanation', 'note', 'grammar_note']);
    const word_mapping = normalizeWordMapping(raw.word_mapping ?? raw.wordMap ?? raw.word_map);

    return {
        darija_text,
        literal_fr: literalCandidate ?? cleanCandidate ?? darija_text,
        clean_fr: cleanCandidate ?? literalCandidate ?? darija_text,
        tone: normalizeTone(toneCandidate, role),
        ...(explanation ? { explanation } : {}),
        ...(word_mapping ? { word_mapping } : {}),
    };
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
            console.log("Gemini Raw:", content);

            let parsed;
            try {
                const candidate = extractJsonCandidate(content);
                parsed = JSON.parse(candidate);
            } catch (jsonError) {
                console.error("JSON Parse failed on content:", content);
                throw jsonError;
            }

            const optionArray = findOptionArray(parsed);
            if (!optionArray) {
                throw new Error("No option array found in Gemini response");
            }

            const normalizedOptions = optionArray
                .map((raw) => normalizeOption(raw, role))
                .filter((opt): opt is NonNullable<typeof opt> => opt !== null)
                .slice(0, 5);

            const validated = ResponseSchema.parse({ options: normalizedOptions });

            return validated.options.map((opt, idx) => ({
                ...opt,
                id: `${role}-${Date.now()}-${idx}`,
                tone: opt.tone,
            }));
        } catch (e) {
            console.error("Gemini Validation Error", e);
            throw new Error("Failed to parse/validate Gemini response");
        }
    }
}
