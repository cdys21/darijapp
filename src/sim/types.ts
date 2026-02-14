export type ConversationId = string;
export type ScenarioId = 'taxi' | 'restaurant' | 'family';
export type Role = 'partner' | 'user';

export interface MessageOption {
    id: string;
    darija_text: string;
    literal_fr: string;
    clean_fr: string;
    audio_url?: string;
    tone: 'polite' | 'neutral' | 'rude' | 'response';
    explanation?: string;
    word_mapping?: {
        darija_word: string;
        french_word: string;
        color_id: number;
    }[];
}

export interface Turn {
    id: number;
    role: Role;
    options: MessageOption[];
    selected_option_id?: string;
}

export interface ConversationState {
    id: ConversationId;
    scenario: ScenarioId;
    turns: Turn[];
    status: 'active' | 'completed';
}
