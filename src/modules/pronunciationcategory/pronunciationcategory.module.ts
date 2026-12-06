import { Module } from '@nestjs/common';
import { PronunciationCategoryService } from './pronunciationcategory.service';
import { PronunciationCategoryController } from './pronunciationcategory.controller';

@Module({
  controllers: [PronunciationCategoryController],
  providers: [PronunciationCategoryService],
})
export class PronunciationcategoryModule {}
