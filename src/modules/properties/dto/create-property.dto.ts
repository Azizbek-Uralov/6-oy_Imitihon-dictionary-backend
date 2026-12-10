import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from 'class-validator';

export class CreatePropertyDto {
  @IsInt()
  @ApiProperty({ description: 'Lug‘at ma’lumoti: categoryId', example: 1 })
  categoryId: number;

  @IsString() @MinLength(1) @MaxLength(64)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: value', example: 'book', minLength: 1, maxLength: 64 })
  value: string;             

  @IsOptional() @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', minLength: 1, maxLength: 64 })
  description?: string;

  @IsOptional() @IsInt() @Min(1)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: position', example: 1, minimum: 1 })
  position?: number;
}