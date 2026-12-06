import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateDictionaryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsInt()
  sourceLanguageId: number;

  @IsInt()
  targetLanguageId: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
