import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreatePronunciationCategoryDto {
  @IsInt()
  languageId: number;

  @IsString()
  @MinLength(1)
  @MaxLength(128)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  position?: number;
}
