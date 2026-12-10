import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateExampleDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: meaningId', example: 1 })
  meaningId: number;

  @IsString() @MinLength(1) @MaxLength(2000)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: value', example: 'book', minLength: 1, maxLength: 2000 })
  value: string;                   

  @IsString() @MinLength(1) @MaxLength(2000)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: usage', example: 'I read a book every day.', minLength: 1, maxLength: 2000 })
  usage: string;                    
}