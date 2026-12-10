import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPronunciationsDto {
  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: wordId', example: 1 })
  wordId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: categoryId', example: 1 })
  categoryId?: number;
}