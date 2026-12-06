import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPronunciationsDto {
  @IsOptional() @Type(() => Number) @IsInt()
  wordId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  categoryId?: number;
}