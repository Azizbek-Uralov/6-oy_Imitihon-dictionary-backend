import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OmitType, PartialType } from '@nestjs/swagger';
import { CreatePronunciationDto } from './create-pronunciation.dto';

export class UpdatePronunciationDto extends PartialType(
  OmitType(CreatePronunciationDto, ['wordId'] as const),
) {}