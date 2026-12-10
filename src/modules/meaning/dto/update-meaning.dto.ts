import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateMeaningDto } from './create-meaning.dto';

export class UpdateMeaningDto extends PartialType(OmitType(CreateMeaningDto, ['wordId'] as const)) {}