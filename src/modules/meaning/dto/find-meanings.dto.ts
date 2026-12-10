import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { CEFR_LEVELS } from '../../../common/enum/cefr-level';
import { CefrLevel } from '../../../../generated/prisma/enums';

export class FindMeaningsDto {
  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: wordId', example: 1 })
  wordId?: number;

  @IsOptional() @IsIn(CEFR_LEVELS)
  @ApiPropertyOptional({ description: 'CEFR darajasi', example: 'a1', enum: ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'] })
  cefrLevel?: CefrLevel;

  @IsOptional() @IsString()
  @ApiPropertyOptional({ description: 'Qidiruv matni', example: 'book' })
  search?: string;
}