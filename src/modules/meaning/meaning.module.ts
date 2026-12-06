import { Module } from '@nestjs/common';
import { MeaningService } from './meaning.service';
import { MeaningController } from './meaning.controller';

@Module({
  controllers: [MeaningController],
  providers: [MeaningService],
})
export class MeaningModule {}