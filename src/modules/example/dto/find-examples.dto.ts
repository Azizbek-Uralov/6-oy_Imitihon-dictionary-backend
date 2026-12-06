import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class FindExamplesDto {
  @IsOptional() @Type(() => Number) @IsInt()
  meaningId?: number;

  @IsOptional() @Type(() => Number) @IsInt()
  wordId?: number;
}