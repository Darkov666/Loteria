import { PrismaService } from '../prisma/prisma.service';
export declare class GameService {
    private prisma;
    constructor(prisma: PrismaService);
    generateWeightedDeck(): Promise<any[]>;
    private weightedRandomIndex;
    recordGame(cardIdsPlayed: number[], durationSec: number): Promise<{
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
