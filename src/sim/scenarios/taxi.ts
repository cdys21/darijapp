import { MessageOption } from '../types';

export const taxiScenario: { opening: MessageOption[] } = {
    opening: [
        {
            id: 'taxi-1',
            darija_text: 'Salam a khti, fin machya?',
            literal_fr: 'Bonjour ma soeur, où allante?',
            clean_fr: 'Bonjour ma soeur, tu vas où?',
            tone: 'neutral',
            explanation: 'Standard greeting.',
            word_mapping: [
                { darija_word: 'Salam', french_word: 'Bonjour', color_id: 1 },
                { darija_word: 'khti', french_word: 'soeur', color_id: 2 },
                { darija_word: 'fin', french_word: 'où', color_id: 3 },
                { darija_word: 'machya', french_word: 'vas', color_id: 4 }
            ]
        },
        {
            id: 'taxi-2',
            darija_text: 'Alhan wa sahlan, chno bghiti?',
            literal_fr: 'Bienvenue, quoi tu veux?',
            clean_fr: 'Bonjour, qu\'est-ce que tu veux?',
            tone: 'polite',
            explanation: 'Very formal.',
        },
        {
            id: 'taxi-3',
            darija_text: 'Mal mok?',
            literal_fr: 'Qu\'est-ce qu\'elle a ta mere?',
            clean_fr: 'C\'est quoi ton problème?',
            tone: 'rude',
            explanation: 'Highly aggressive. Uses "mother" as an insult anchor.',
        }
    ]
};
