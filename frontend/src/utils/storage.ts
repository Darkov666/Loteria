
export interface CardStats {
    id: number;
    count: number;
}

export interface GameRecord {
    id: string; // UUID or timestamp
    timestamp: number;
    durationSec: number;
    cardsDrawn: number;
    cardIds: number[];
}

const STORAGE_KEY_GAMES = 'loteria_games_v1';
const STORAGE_KEY_STATS = 'loteria_stats_v1';

export const saveGame = (cardIds: number[], durationSec: number) => {
    const newGame: GameRecord = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        durationSec,
        cardsDrawn: cardIds.length,
        cardIds
    };

    // Save Game
    const games = getGames();
    games.push(newGame);
    localStorage.setItem(STORAGE_KEY_GAMES, JSON.stringify(games));

    // Update Overall Stats
    const stats = getCardStats();
    cardIds.forEach(id => {
        if (!stats[id]) stats[id] = 0;
        stats[id]++;
    });
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
};

export const getGames = (): GameRecord[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_GAMES);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

export const getCardStats = (): Record<number, number> => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_STATS);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
};

export const clearStats = () => {
    localStorage.removeItem(STORAGE_KEY_GAMES);
    localStorage.removeItem(STORAGE_KEY_STATS);
};
