import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindExamplesDto {
  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: meaningId', example: 1 })
  meaningId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: wordId', example: 1 })
  wordId?: number;
}