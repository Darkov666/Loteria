import { GameService } from './game.service';
export declare class GameController {
    private readonly gameService;
    constructor(gameService: GameService);
    getNewDeck(): Promise<any[]>;
    endGame(data: {
        cardIds: number[];
        durationSec: number;
    }): Promise<{
        id: number;
        startedAt: Date;
        endedAt: Date | null;
        durationSec: number;
        cardsDrawn: number;
        sequence: import(".prisma/client").Prisma.JsonValue | null;
    }>;
    getStats(): Promise<{
        totalGames: number;
        topCards: {
            id: number;
            name: string;
            imageUrl: string;
            count: number;
            frequency: number;
        }[];
        avgDuration: number;
        avgCardsDrawn: number;
    }>;
}
