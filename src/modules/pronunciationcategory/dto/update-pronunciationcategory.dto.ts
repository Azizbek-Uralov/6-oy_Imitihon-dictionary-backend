import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PartialType } from '@nestjs/swagger';
import { CreatePronunciationCategoryDto } from './create-pronunciationcategory.dto';

export class UpdatePronunciationcategoryDto extends PartialType(CreatePronunciationCategoryDto) {}
