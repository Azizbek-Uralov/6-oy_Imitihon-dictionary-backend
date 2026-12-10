import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: title', example: 'O‘zbekcha lug‘at', minLength: 1, maxLength: 128 })
  title: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', maxLength: 128 })
  description?: string;
}
