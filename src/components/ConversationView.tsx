"use client";

import React, { useState } from 'react';
import { ConversationEngine } from '@/sim/engine';
import { ConversationState } from '@/sim/types';
import { MessageBubble } from './MessageBubble';
import { Loader2 } from 'lucide-react';

export function ConversationView() {
    // Initialize engine with useAI=true to enable dynamic content
    const [engine] = useState(() => new ConversationEngine('taxi', true));
    const [state, setState] = useState<ConversationState>(engine.getState());
    const [started, setStarted] = useState(false);
    const [loading, setLoading] = useState(false);

    const startConversation = async () => {
        setLoading(true);
        try {
            await engine.start();
            setState({ ...engine.getState() });
            setStarted(true);
        } catch (e) {
            console.error("Failed to start", e);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = async (turnId: number, optionId: string) => {
        setLoading(true);
        try {
            await engine.selectOption(turnId, optionId);
            setState({ ...engine.getState() });
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (!started) {
        return (
            <div className="flex flex-col items-center justify-center p-12 h-[calc(100vh-80px)]">
                <h1 className="text-2xl font-bold mb-6">Scenario: Taxi</h1>
                <button
                    onClick={startConversation}
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                >
                    {loading && <Loader2 className="animate-spin" size={20} />}
                    {loading ? 'Generating...' : 'Start Conversation'}
                </button>
            </div>
        );
    }

    const currentTurn = state.turns[state.turns.length - 1];
    const history = state.turns.slice(0, state.turns.length - 1);

    return (
        <div className="max-w-2xl mx-auto p-4 flex flex-col h-[calc(100vh-80px)]">
            <div className="flex-1 overflow-y-auto pb-24">
                {/* History */}
                {history.map((turn) => {
                    const selected = turn.options.find(o => o.id === turn.selected_option_id);
                    if (!selected) return null;
                    return (
                        <div key={turn.id} className={`flex ${turn.role === 'partner' ? 'justify-start' : 'justify-end'} opacity-60`}>
                            <div className={`p-3 rounded-lg mb-2 ${turn.role === 'partner' ? 'bg-gray-200 text-black' : 'bg-blue-800 text-white'}`}>
                                {selected.darija_text}
                            </div>
                        </div>
                    );
                })}

                {/* Current Turn */}
                {state.status === 'active' && (
                    <div className="mt-8">
                        <h3 className="text-center text-sm text-gray-500 mb-4 uppercase tracking-widest flex items-center justify-center gap-2">
                            {loading && <Loader2 className="animate-spin" size={16} />}
                            {currentTurn.role === 'partner' ? 'Partner is speaking...' : 'Your turn'}
                        </h3>
                        <div className="space-y-4">
                            {currentTurn.options.map(option => (
                                <MessageBubble
                                    key={option.id}
                                    option={option}
                                    isPartner={currentTurn.role === 'partner'}
                                    onSelect={(id) => handleSelect(currentTurn.id, id)}
                                    disabled={loading}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {state.status === 'completed' && (
                    <div className="mt-12 text-center p-8 bg-green-100 rounded-xl">
                        <h2 className="text-3xl font-bold text-green-800 mb-2">🎉 Bravo!</h2>
                        <p className="text-green-700">You completed the conversation.</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 text-green-800 underline"
                        >
                            Try again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
