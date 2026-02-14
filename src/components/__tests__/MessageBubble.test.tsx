import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MessageBubble } from '../MessageBubble';
import { MessageOption } from '@/sim/types';

const mockOption: MessageOption = {
    id: 'test-1',
    darija_text: 'Salam',
    literal_fr: 'Bonjour',
    clean_fr: 'Salut',
    tone: 'neutral'
};

describe('MessageBubble', () => {
    it('renders darija text initially', () => {
        render(
            <MessageBubble
                option={mockOption}
                onSelect={() => { }}
                isPartner={true}
            />
        );
        expect(screen.getByText('Salam')).toBeInTheDocument();
        expect(screen.queryByText('Salut')).not.toBeInTheDocument();
    });

    it('expands on click for partner message', () => {
        render(
            <MessageBubble
                option={mockOption}
                onSelect={() => { }}
                isPartner={true}
            />
        );

        fireEvent.click(screen.getByText('Salam'));
        expect(screen.getByText('Salut')).toBeInTheDocument();
        expect(screen.getByText('Bonjour')).toBeInTheDocument();
    });

    it('triggers onSelect immediately for user message', () => {
        const handleSelect = jest.fn();
        render(
            <MessageBubble
                option={mockOption}
                onSelect={handleSelect}
                isPartner={false}
            />
        );

        fireEvent.click(screen.getByText('Salam'));
        expect(handleSelect).toHaveBeenCalledWith('test-1');
    });
});
