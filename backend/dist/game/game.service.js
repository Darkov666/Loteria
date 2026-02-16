"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GameService = class GameService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generateWeightedDeck() {
        const cards = await this.prisma.card.findMany({
            include: {
                appearances: true,
            },
        });
        if (cards.length === 0) {
            return [];
        }
        const weightedCards = cards.map((card) => {
            const totalAppearances = card.appearances.reduce((sum, app) => sum + app.count, 0);
            const weight = 1 / (totalAppearances + 1);
            return { ...card, weight };
        });
        const deck = [];
        const pool = [...weightedCards];
        while (pool.length > 0) {
            const selectedIndex = this.weightedRandomIndex(pool);
            const selectedCard = pool[selectedIndex];
            deck.push(selectedCard);
            pool.splice(selectedIndex, 1);
        }
        return deck;
    }
    weightedRandomIndex(pool) {
        const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
        let random = Math.random() * totalWeight;
        for (let i = 0; i < pool.length; i++) {
            random -= pool[i].weight;
            if (random <= 0) {
                return i;
            }
        }
        return pool.length - 1;
    }
    async recordGame(cardIdsPlayed, durationSec) {
        const game = await this.prisma.game.create({
            data: {
                startedAt: new Date(Date.now() - durationSec * 1000),
                endedAt: new Date(),
                durationSec,
                cardsDrawn: cardIdsPlayed.length,
                sequence: JSON.stringify(cardIdsPlayed),
            }
        });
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
};
exports.GameService = GameService;
exports.GameService = GameService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GameService);
//# sourceMappingURL=game.service.js.map