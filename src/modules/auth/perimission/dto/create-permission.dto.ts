import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePermissionDto {
  @IsString()
  @MinLength(1)
  @MaxLength(32)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: resource', example: 'word', minLength: 1, maxLength: 32 })
  resource: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  @ApiProperty({ description: 'Lug‘at ma’lumoti: action', example: 'create', minLength: 1, maxLength: 32 })
  action: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: description', example: 'Lug‘at yozuvi', maxLength: 32 })
  description?: string;
}
