import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindPropertiesDto {
  @IsOptional() @Type(() => Number) @IsInt()
  categoryId?: number;        

  @IsOptional() @Type(() => Number) @IsInt()
  languageId?: number;        
}