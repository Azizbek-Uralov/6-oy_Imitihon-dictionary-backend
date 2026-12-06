import { IsInt, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePronunciationDto {
  @IsInt()
  wordId: number;

  @IsInt()
  categoryId: number;

  @IsString() @MinLength(1) @MaxLength(128)
  value: string;

  @IsOptional() @IsString() @MaxLength(256)
  audio?: string;
}