
import { LOTERIA_CARDS } from '../data/cards';

export interface CardData {
    id: number;
    index: number;
    name: string;
    imageUrl: string;
    audioUrl: string;
}

// Standard Fisher-Yates Shuffle
export const generateWeightedDeck = (): CardData[] => {
    // We ignore weights to ensure true randomness every time, 
    // unless the user specifically wants "Smart Shuffle" (not requested yet).
    // The previous implementation might have been biased or deterministic if stats were static.

    // 1. Create a copy of the cards
    const deck = LOTERIA_CARDS.map(card => ({
        id: card.id,
        index: card.id,
        name: card.name,
        imageUrl: card.imageUrl,
        audioUrl: '' // handled by TTS, placeholder
    }));

    // 2. Fisher-Yates Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
};
