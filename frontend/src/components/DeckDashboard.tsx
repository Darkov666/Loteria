
import React from 'react';
import type { CardData } from '../hooks/useGame';
import { Card } from './Card';
import { motion, AnimatePresence } from 'framer-motion';

interface DeckDashboardProps {
    isOpen: boolean;
    onClose: () => void;
    deck: CardData[];
    currentIndex: number;
}

export const DeckDashboard: React.FC<DeckDashboardProps> = ({ isOpen, onClose, deck, currentIndex }) => {
    // Determine remaining cards
    // Cards already shown: indices 0 to currentIndex
    // Remaining cards: indices currentIndex + 1 to end
    const remainingCards = deck.slice(currentIndex + 1);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight flex items-center gap-3">
                                <span>🃏</span>
                                Baraja Restante
                                <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-bold">
                                    {remainingCards.length} Cartas
                                </span>
                            </h2>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 text-xl font-bold">✕</button>
                        </div>

                        {/* Content */}
                        <div className="p-6 bg-slate-50 min-h-[300px]">
                            {remainingCards.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full py-20 opacity-50">
                                    <div className="text-6xl mb-4">🚫</div>
                                    <p className="text-xl font-bold text-gray-400 uppercase">No hay cartas restantes</p>
                                    <p className="text-sm text-gray-400">¡Se ha terminado la baraja!</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center">
                                    {remainingCards.map((card, i) => (
                                        <div key={`${card.id}-${i}`} className="relative group">
                                            <Card
                                                id={card.id}
                                                name={card.name}
                                                imageUrl={card.imageUrl}
                                                className="w-32 h-48 md:w-40 md:h-60 text-sm shadow-md border border-gray-200 group-hover:transform group-hover:scale-105 transition-transform duration-200"
                                            />
                                            {/* Overlay number just to be clear on order? Maybe not needed for Loteria usually random shuffle but here it is fixed order remaining */}
                                            <div className="absolute -top-2 -right-2 bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                                                {i + 1}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
