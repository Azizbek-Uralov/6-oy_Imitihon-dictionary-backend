import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { CefrLevel } from '../../../../generated/prisma/enums';
import { CEFR_LEVELS } from '../../../common/enum/cefr-level';

export class CreateMeaningDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: wordId', example: 1 })
  wordId: number;

  @IsOptional()
  @IsString()
  @MaxLength(128)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: shortValue', example: 'kitob', maxLength: 128 })
  shortValue?: string;

  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: value', example: 'book', minLength: 1, maxLength: 2000 })
  value: string;
  
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: notes', example: 'O‘qish uchun nashr', maxLength: 2000 })
  notes?: string;

  @IsOptional()
  @IsIn(CEFR_LEVELS)
  @ApiPropertyOptional({ description: 'CEFR darajasi', example: 'a1', enum: ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] })
  cefrLevel?: CefrLevel;

  @IsOptional()
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: position', example: 1, minimum: 1 })
  position?: number;
}
