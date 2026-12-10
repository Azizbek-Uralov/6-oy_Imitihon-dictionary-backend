import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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
  @ApiProperty({ description: 'Lug‘at ma’lumoti: languageId', example: 1 })
  languageId: number;

  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', minLength: 1, maxLength: 128 })
  title: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', maxLength: 128 })
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: position', example: 1, minimum: 1 })
  position?: number;
}
