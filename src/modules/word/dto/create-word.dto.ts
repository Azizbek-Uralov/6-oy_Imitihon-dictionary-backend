import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateWordDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: dictionaryId', example: 1 })
  dictionaryId: number;

  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: partOfSpeechId', example: 1 })
  partOfSpeechId: number;

  @IsString() @MinLength(1) @MaxLength(128)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: value', example: 'book', minLength: 1, maxLength: 128 })
  value: string;
}