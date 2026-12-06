import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FindWordsDto extends PaginationDto {
  @IsOptional() @IsString()
  search?: string;

  @IsOptional() @Type(() => Number) @IsInt()
  dictionaryId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  partOfSpeechId?: number;
}