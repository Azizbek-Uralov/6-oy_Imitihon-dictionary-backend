import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FindWordsDto extends PaginationDto {
  @IsOptional() @IsString()
  @ApiPropertyOptional({ description: 'Qidiruv matni', example: 'book' })
  search?: string;

  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: dictionaryId', example: 1 })
  dictionaryId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: partOfSpeechId', example: 1 })
  partOfSpeechId?: number;
}