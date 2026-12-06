import { Module } from '@nestjs/common';
import { PropertycategoryService } from './propertycategory.service';
import { PropertycategoryController } from './propertycategory.controller';

@Module({
  controllers: [PropertycategoryController],
  providers: [PropertycategoryService],
})
export class PropertycategoryModule {}
