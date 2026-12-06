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
  wordId: number;

  @IsOptional()
  @IsString()
  @MaxLength(128)
  shortValue?: string;

  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  value: string;
  
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @IsOptional()
  @IsIn(CEFR_LEVELS)
  cefrLevel?: CefrLevel;

  @IsOptional()
  @IsInt()
  @Min(1)
  position?: number;
}
