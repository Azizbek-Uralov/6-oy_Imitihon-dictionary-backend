import { Module } from '@nestjs/common';
import { PronunciationService } from './pronunciation.service';
import { PronunciationController } from './pronunciation.controller';

@Module({
  controllers: [PronunciationController],
  providers: [PronunciationService],
})
export class PronunciationModule {}
