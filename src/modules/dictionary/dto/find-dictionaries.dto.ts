import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class FindDictionariesDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Qidiruv matni', example: 'book' })
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: sourceLanguageId', example: 1 })
  sourceLanguageId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: targetLanguageId', example: 2 })
  targetLanguageId?: number;

  @IsOptional()
  @Transform(({ value }) =>
    value === 'true' ? true : value === 'false' ? false : value,
  )
  @IsBoolean()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: isActive', example: true })
  isActive?: boolean;
}
