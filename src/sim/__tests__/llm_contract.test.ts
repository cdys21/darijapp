import { GeminiService } from '../llm/gemini';
import { Turn } from '../types';

// Mock generation
const mockGenerate = jest.fn();

jest.mock('@google/generative-ai', () => {
    return {
        GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
            getGenerativeModel: jest.fn().mockReturnValue({
                generateContent: mockGenerate
            })
        }))
    };
});

describe('GeminiService Contract', () => {
    beforeEach(() => {
        mockGenerate.mockClear();
    });

    it('should parse valid JSON from Gemini into MessageOptions', async () => {
        // Mock successful JSON response
        mockGenerate.mockResolvedValueOnce({
            response: {
                text: () => JSON.stringify({
                    options: [
                        {
                            darija_text: "Salam",
                            literal_fr: "Paix",
                            clean_fr: "Bonjour",
                            tone: "neutral",
                            word_mapping: []
                        },
                        {
                            darija_text: "Labas",
                            literal_fr: "Ca va",
                            clean_fr: "Comment ça va",
                            tone: "polite",
                            word_mapping: []
                        },
                        {
                            darija_text: "Fin gadya",
                            literal_fr: "Ou allante",
                            clean_fr: "Tu vas ou",
                            tone: "rude",
                            word_mapping: []
                        }
                    ]
                })
            }
        });

        const service = new GeminiService('mock-key');
        const history: Turn[] = [];

        const options = await service.generateOptions(history, 'taxi', 'partner');

        expect(options).toHaveLength(3);
        expect(options[0].darija_text).toBe("Salam");
        expect(options[0].id).toBeDefined();
    });

    it('should throw nice error on invalid JSON', async () => {
        mockGenerate.mockResolvedValueOnce({
            response: {
                text: () => "Not JSON"
            }
        });

        const service = new GeminiService('mock-key');
        await expect(service.generateOptions([], 'taxi', 'partner'))
            .rejects.toThrow("Failed to parse/validate Gemini response");
    });
});
