"use client";

import React, { useState } from 'react';
import { MessageOption } from '@/sim/types';
import { Volume2 } from 'lucide-react';

interface Props {
    option: MessageOption;
    onSelect: (id: string) => void;
    isPartner: boolean;
    disabled?: boolean;
}

export function MessageBubble({ option, onSelect, isPartner, disabled }: Props) {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleClick = () => {
        if (disabled) return;
        if (isPartner && !isExpanded) {
            setIsExpanded(true);
        } else if (isPartner && isExpanded) {
            // If expanded, clicking the bubble again collapses it? 
            // Or select button does the job? 
            // Per spec: "User clicks a message to reveal... Selection: User confirms their choice"
        } else {
            // User bubble - select immediately? Or preview?
            // For MVP simplicty, let's say User bubble is click-to-send.
            onSelect(option.id);
        }
    };

    const handlePartnerSelect = (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect(option.id);
    };

    return (
        <div
            onClick={handleClick}
            className={`
        p-4 rounded-xl mb-4 max-w-[85%] cursor-pointer transition-all border-2
        ${isPartner ? 'bg-white text-black self-start mr-auto' : 'bg-blue-600 text-white self-end ml-auto'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'}
        ${isExpanded ? 'border-blue-400 shadow-lg' : 'border-transparent'}
      `}
        >
            <div className="font-medium text-lg mb-1">{option.darija_text}</div>

            {isExpanded && isPartner && (
                <div className="mt-3 pt-3 border-t border-gray-200 animate-in fade-in slide-in-from-top-2">
                    {/* Audio Control */}
                    <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 mb-2">
                        <Volume2 size={16} className="text-gray-600" />
                    </button>

                    {/* Literal Translation */}
                    <div className="text-sm text-gray-500 mb-1 font-mono">
                        {/* TODO: Implement colored word mapping */}
                        {option.literal_fr}
                    </div>

                    {/* Clean Translation */}
                    <div className="text-md font-semibold text-blue-800 mb-2">
                        {option.clean_fr}
                    </div>

                    {/* Explanation */}
                    {option.explanation && (
                        <div className="text-xs bg-yellow-50 p-2 rounded text-yellow-800 mb-3">
                            💡 {option.explanation}
                        </div>
                    )}

                    <button
                        onClick={handlePartnerSelect}
                        className="w-full py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700"
                    >
                        Ca, c&apos;est ce qu&apos;il a dit
                    </button>
                </div>
            )}
        </div>
    );
}
