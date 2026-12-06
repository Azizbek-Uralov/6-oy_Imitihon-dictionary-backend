import { Module } from '@nestjs/common';
import { PartofspeachService } from './partofspeach.service';
import { PartofspeachController } from './partofspeach.controller';

@Module({
  controllers: [PartofspeachController],
  providers: [PartofspeachService],
})
export class PartofspeachModule {}
