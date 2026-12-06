import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { CEFR_LEVELS } from '../../../common/enum/cefr-level';
import { CefrLevel } from '../../../../generated/prisma/enums';

export class FindMeaningsDto {
  @IsOptional() @Type(() => Number) @IsInt()
  wordId?: number;

  @IsOptional() @IsIn(CEFR_LEVELS)
  cefrLevel?: CefrLevel;

  @IsOptional() @IsString()
  search?: string;
}