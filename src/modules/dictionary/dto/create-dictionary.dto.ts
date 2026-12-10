import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', minLength: 1, maxLength: 128 })
  title: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', maxLength: 128 })
  description?: string;

  @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: sourceLanguageId', example: 1 })
  sourceLanguageId: number;

  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: targetLanguageId', example: 2 })
  targetLanguageId: number;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: isActive', example: true })
  isActive?: boolean;
}
