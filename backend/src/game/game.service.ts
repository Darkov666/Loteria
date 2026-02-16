
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GameService {
    constructor(private prisma: PrismaService) { }

    /**
     * Generates a deck using weighted probability based on card appearance history.
     * If a card has appeared often, its weight is lower.
     */
    async generateWeightedDeck() {
        // 1. Fetch all cards and their appearance counts
        const cards = await this.prisma.card.findMany({
            include: {
                appearances: true,
            },
        });

        if (cards.length === 0) {
            return []; // Deck empty or not initialized
        }

        // 2. Calculate weights
        // Formula: Weight = 1 / (Appearances + 1)
        // This makes rarely seen cards have higher weight.
        const weightedCards = cards.map((card) => {
            const totalAppearances = card.appearances.reduce((sum, app) => sum + app.count, 0);
            const weight = 1 / (totalAppearances + 1);
            return { ...card, weight };
        });

        // 3. Shuffle using weighted random selection (without replacement for a single deck)
        const deck: any[] = [];
        const pool = [...weightedCards];

        while (pool.length > 0) {
            const selectedIndex = this.weightedRandomIndex(pool);
            const selectedCard = pool[selectedIndex];

            deck.push(selectedCard);
            // Remove selected from pool
            pool.splice(selectedIndex, 1);
        }

        return deck;
    }

    /*
     * Selects an index from the pool based on weights.
     */
    private weightedRandomIndex(pool: { weight: number }[]): number {
        const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
        let random = Math.random() * totalWeight;

        for (let i = 0; i < pool.length; i++) {
            random -= pool[i].weight;
            if (random <= 0) {
                return i;
            }
        }
        return pool.length - 1; // Fallback
    }

    /**
     * Records the game results to update statistics
     */
    async recordGame(cardIdsPlayed: number[], durationSec: number) {
        // Create Game Record
        const game = await this.prisma.game.create({
            data: {
                startedAt: new Date(Date.now() - durationSec * 1000), // Estimate start
                endedAt: new Date(),
                durationSec,
                cardsDrawn: cardIdsPlayed.length,
                sequence: JSON.stringify(cardIdsPlayed),
            }
        });

        // Update stats for each card played
        for (const cardId of cardIdsPlayed) {
            await this.prisma.cardAppearance.upsert({
                where: { cardId: cardId },
                update: { count: { increment: 1 } },
                create: {
                    cardId: cardId,
                    count: 1
                }
            });
        }
        return game;
    }

    async getStats() {
        const totalGames = await this.prisma.game.count();

        // Get top frequent cards
        const appearances = await this.prisma.cardAppearance.findMany({
            include: { card: true },
            orderBy: { count: 'desc' },
            take: 10
        });

        const formattedStats = appearances.map(app => ({
            id: app.cardId,
            name: app.card.name,
            imageUrl: app.card.imageUrl,
            count: app.count,
            frequency: totalGames > 0 ? (app.count / totalGames) : 0
        }));

        // Get avg duration
        const aggregations = await this.prisma.game.aggregate({
            _avg: {
                durationSec: true,
                cardsDrawn: true
            }
        });

        return {
            totalGames,
            topCards: formattedStats,
            avgDuration: aggregations._avg.durationSec || 0,
            avgCardsDrawn: aggregations._avg.cardsDrawn || 0
        };
    }
}
