import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreatePropertyCategoryDto {
  @IsInt()
  languageId: number;

  @IsString()
  @MinLength(1)
  @MaxLength(64)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isMutuallyExclusive?: boolean;

  @IsOptional()
  @IsInt()
  @Min(1)
  position?: number;
}
