import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPronunciationCategoriesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  languageId?: number;
}
