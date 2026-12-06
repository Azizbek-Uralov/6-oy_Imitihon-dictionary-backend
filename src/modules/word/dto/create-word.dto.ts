import { IsInt, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateWordDto {
  @IsInt()
  dictionaryId: number;

  @IsInt()
  partOfSpeechId: number;

  @IsString() @MinLength(1) @MaxLength(128)
  value: string;
}