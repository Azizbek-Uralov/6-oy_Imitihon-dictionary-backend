import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreatePartofspeechDto {
  @IsInt()
  languageId: number;

  @IsString()
  @MaxLength(64)
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  @IsNotEmpty()
  shortTitle?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  position?: number;
}
