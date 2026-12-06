import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPropertyCategoriesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  languageId?: number;
}