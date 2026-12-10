import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreatePartofspeechDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: languageId', example: 1 })
  languageId: number;

  @IsString()
  @MaxLength(64)
  @IsNotEmpty()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', maxLength: 64 })
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  @IsNotEmpty()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: shortTitle', example: 'O‘zbekcha lug‘at', maxLength: 16 })
  shortTitle?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi' })
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: position', example: 1, minimum: 1 })
  position?: number;
}
