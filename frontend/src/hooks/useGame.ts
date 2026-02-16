
import { useState, useEffect, useRef } from 'react';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

import { generateWeightedDeck } from '../utils/gameLogic';
import { saveGame } from '../utils/storage';

export interface CardData {
    id: number;
    index: number;
    name: string;
    imageUrl: string;
    audioUrl: string;
}

export const useGame = () => {
    const [deck, setDeck] = useState<CardData[]>([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speedMs, setSpeedMs] = useState(3000);
    const [history, setHistory] = useState<CardData[]>([]);

    const timerRef = useRef<number | null>(null);
    const startTimeRef = useRef<number | null>(null);

    const historyRef = useRef<CardData[]>([]);

    // Native TTS
    const speakText = async (text: string, rate: number = 1.0) => {
        try {
            await TextToSpeech.speak({
                text: text,
                lang: 'es-MX',
                rate: rate,
                pitch: 1.0,
                volume: 1.0,
                category: 'ambient',
            });
        } catch (e) {
            // Fallback for Web/Desktop
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = 'es-MX';
                utterance.rate = rate;
                utterance.volume = 1.0;
                window.speechSynthesis.speak(utterance);
            }
        }
    };

    // Record game stats
    const recordGameStats = () => {
        // Use ref to access latest history without closure staleness
        if (historyRef.current.length === 0 || !startTimeRef.current) return;

        const durationSec = Math.floor((Date.now() - startTimeRef.current) / 1000);
        const cardIds = historyRef.current.map(c => c.id);

        // Save locally
        saveGame(cardIds, durationSec);
    };

    // Load deck
    // Load deck
    const shuffleDeck = async () => {
        // Save stats of pending game if ANY card was drawn
        if (historyRef.current.length > 0 && startTimeRef.current) {
            recordGameStats();
        }

        setIsPlaying(false);
        setCurrentIndex(-1);
        setHistory([]);
        historyRef.current = [];
        startTimeRef.current = null;

        // Generate Local Weighted Deck
        const newDeck = generateWeightedDeck();

        setDeck(newDeck);
        speakText("Barajear");
        return newDeck;
    };

    // Auto-shuffle on mount
    useEffect(() => {
        shuffleDeck();
    }, []);

    // Toggle Play / Game Logic
    const togglePlay = async () => {
        // Stop
        if (isPlaying) {
            setIsPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return;
        }

        // Check for empty deck and shuffle if needed
        let currentDeck = deck;
        if (deck.length === 0) {
            currentDeck = await shuffleDeck();
        }

        // Start
        if (currentIndex >= currentDeck.length - 1) {
            // Restart if finished
            setCurrentIndex(-1);
            setHistory([]);
            historyRef.current = [];
        }

        // Intro Phrase only if starting from beginning
        if (currentIndex === -1) {
            speakText("¡Corre y se va corriendo!", 1.1);
            // Delay the start of the interval to let the phrase finish
            setTimeout(() => {
                setIsPlaying(true);
                startTimeRef.current = Date.now();
            }, 2000);
        } else {
            setIsPlaying(true);
            if (!startTimeRef.current) startTimeRef.current = Date.now();
        }
    };

    // Game Loop
    useEffect(() => {
        if (isPlaying && deck.length > 0) {
            const nextTick = () => {
                setCurrentIndex(prev => {
                    const next = prev + 1;
                    if (next >= deck.length) {
                        setIsPlaying(false);
                        speakText("¡Lotería!");
                        // Auto-save stats when game finishes
                        recordGameStats();
                        return prev;
                    }
                    return next;
                });
            };

            // If we are at -1 (Start), call nextTick immediately to show the first card after intro
            if (currentIndex === -1) {
                nextTick();
            }

            timerRef.current = setInterval(nextTick, speedMs);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isPlaying, deck.length, speedMs]);

    // Update History & Speak when card changes
    useEffect(() => {
        if (currentIndex >= 0 && deck[currentIndex]) {
            const card = deck[currentIndex];
            setHistory(prev => {
                const nextHistory = (prev.length > 0 && prev[0].id === card.id) ? prev : [card, ...prev];
                historyRef.current = nextHistory; // Sync Ref
                return nextHistory;
            });
            speakText(card.name);
        }
    }, [currentIndex, deck]);

    return {
        currentCard: currentIndex >= 0 ? deck[currentIndex] : null,
        history,
        isPlaying,
        togglePlay,
        shuffleDeck,
        setSpeedMs,
        speedMs,
        deckSize: deck.length,
        progress: currentIndex + 1,
        deck
    };
};
