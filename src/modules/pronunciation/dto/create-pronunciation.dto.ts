import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePronunciationDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: wordId', example: 1 })
  wordId: number;

  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: categoryId', example: 1 })
  categoryId: number;

  @IsString() @MinLength(1) @MaxLength(128)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: value', example: 'book', minLength: 1, maxLength: 128 })
  value: string;

  @IsOptional() @IsString() @MaxLength(256)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: audio', example: 'https://example.uz/book.mp3', minLength: 1, maxLength: 128 })
  audio?: string;
}