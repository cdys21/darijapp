import { ConversationEngine } from '../engine';

// Mock fetch globally
global.fetch = jest.fn();

describe('ConversationEngine Async', () => {
    beforeEach(() => {
        (fetch as jest.Mock).mockClear();
    });

    it('should initialize', () => {
        const engine = new ConversationEngine('taxi');
        expect(engine.getState().status).toBe('active');
    });

    it('should start asynchronously', async () => {
        const engine = new ConversationEngine('taxi');
        const state = await engine.start();
        expect(state.turns).toHaveLength(1);
    });

    it('should call API when useAI is true', async () => {
        const mockOptions = [{ id: 'ai-1', darija_text: 'AI', literal_fr: '', clean_fr: '', tone: 'neutral' }];
        (fetch as jest.Mock).mockResolvedValueOnce({
            ok: true,
            json: async () => ({ options: mockOptions })
        });

        const engine = new ConversationEngine('taxi', true);
        // Start (Turn 0) might still use hardcoded override for stability, 
        // let's check subsequent turn if needed, OR checking logic in fetchOptions.
        // In current implementation, `fetchOptions` checks `!this.useAI`.

        // Actually, create a scenario where we expect AI call.
        // Turn 0 logic: "if (!this.useAI) ... else try fetch".
        // So if useAI=true, it SHOULD fetch even for turn 0.

        await engine.start();

        expect(fetch).toHaveBeenCalledWith('/api/chat', expect.objectContaining({
            method: 'POST',
            body: expect.stringContaining('"role":"partner"')
        }));
    });

    it('should fallback to mock if API fails', async () => {
        (fetch as jest.Mock).mockRejectedValueOnce(new Error('API Fail'));

        const engine = new ConversationEngine('taxi', true);
        const state = await engine.start();

        expect(state.turns).toHaveLength(1);
        expect(state.turns[0].options[0].darija_text).toContain('Mock');
    });
});
