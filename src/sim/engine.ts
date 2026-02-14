import { ConversationState, MessageOption, ScenarioId, Turn } from './types';
import { taxiScenario } from './scenarios/taxi';

export class ConversationEngine {
    private state: ConversationState;
    // If true, we fetch from API. If false (default), we use mocks.
    private useAI: boolean;

    constructor(scenarioId: ScenarioId, useAI = false) {
        this.useAI = useAI;
        this.state = {
            id: crypto.randomUUID(),
            scenario: scenarioId,
            turns: [],
            status: 'active',
        };
    }

    // Now async because it might call API
    public async start(): Promise<ConversationState> {
        const initialTurn = await this.generatePartnerTurn(0);
        this.state.turns.push(initialTurn);
        return this.state;
    }

    public getState(): ConversationState {
        return this.state;
    }

    public async selectOption(turnIndex: number, optionId: string): Promise<ConversationState> {
        const turn = this.state.turns[turnIndex];
        if (!turn) throw new Error('Turn not found');
        if (turn.selected_option_id) throw new Error('Turn already completed');

        turn.selected_option_id = optionId;

        if (this.state.turns.length >= 5) {
            this.state.status = 'completed';
        } else {
            const nextTurnIndex = this.state.turns.length;
            const role = nextTurnIndex % 2 === 0 ? 'partner' : 'user';

            const nextTurn = role === 'partner'
                ? await this.generatePartnerTurn(nextTurnIndex)
                : await this.generateUserTurn(nextTurnIndex);

            this.state.turns.push(nextTurn);
        }

        return this.state;
    }

    private async generatePartnerTurn(index: number): Promise<Turn> {
        return {
            id: index,
            role: 'partner',
            options: await this.fetchOptions('partner', index)
        };
    }

    private async generateUserTurn(index: number): Promise<Turn> {
        return {
            id: index,
            role: 'user',
            options: await this.fetchOptions('user', index)
        };
    }

    private async fetchOptions(role: 'partner' | 'user', index: number): Promise<MessageOption[]> {
        // 1. Hardcoded Override for Turn 0 (Partner) if we want a fixed start
        // However, specs say "The character always starts... For each one she gets multiple starting points"
        // So even turn 0 could be AI generated if we want variety, but usually establishing context is good.
        // Let's stick to Mock for Turn 0 of Taxi if useAI is false, or if we want standard start.

        if (!this.useAI) {
            if (this.state.scenario === 'taxi' && index === 0 && role === 'partner') {
                return taxiScenario.opening;
            }
            return this.mockOptions(role, index);
        }

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    history: this.state.turns,
                    scenario: this.state.scenario,
                    role: role
                })
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error(`API Error: ${response.status}`, errorText);
                throw new Error(`API Error: ${response.status} - ${errorText}`);
            }

            const data = await response.json();
            return data.options;
        } catch (e) {
            console.error("AI Generation failed, falling back to mock", e);
            return this.mockOptions(role, index);
        }
    }

    private mockOptions(role: 'partner' | 'user', index: number): MessageOption[] {
        return [
            {
                id: `mock-${index}-1`,
                darija_text: `Mock ${role} message ${index}.1`,
                literal_fr: "Literal trans",
                clean_fr: "Clean trans",
                tone: 'neutral'
            },
            {
                id: `mock-${index}-2`,
                darija_text: `Mock ${role} message ${index}.2`,
                literal_fr: "Literal trans",
                clean_fr: "Clean trans",
                tone: 'neutral'
            },
            {
                id: `mock-${index}-3`,
                darija_text: `Mock ${role} message ${index}.3`,
                literal_fr: "Literal trans",
                clean_fr: "Clean trans",
                tone: 'neutral'
            }
        ];
    }
}
