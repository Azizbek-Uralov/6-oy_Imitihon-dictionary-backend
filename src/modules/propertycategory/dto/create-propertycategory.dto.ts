import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreatePropertycategoryDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: languageId', example: 1 })
  languageId: number;

  @IsString()
  @MinLength(1)
  @MaxLength(64)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', minLength: 1, maxLength: 64 })
  title: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', maxLength: 64 })
  description?: string;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: isMutuallyExclusive', example: false })
  isMutuallyExclusive?: boolean;

  @IsOptional()
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: position', example: 1, minimum: 1 })
  position?: number;
}
