import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardsModule } from './cards/cards.module';
import { GameModule } from './game/game.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [CardsModule, GameModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
