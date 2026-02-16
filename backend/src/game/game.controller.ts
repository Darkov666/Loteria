
import { Controller, Get, Post, Body } from '@nestjs/common';
import { GameService } from './game.service';

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) { }

  @Get('deck')
  async getNewDeck() {
    return await this.gameService.generateWeightedDeck();
  }

  @Post('end')
  async endGame(@Body() data: { cardIds: number[], durationSec: number }) {
    return await this.gameService.recordGame(data.cardIds, data.durationSec);
  }

  @Get('stats')
  async getStats() {
    return await this.gameService.getStats();
  }
}
