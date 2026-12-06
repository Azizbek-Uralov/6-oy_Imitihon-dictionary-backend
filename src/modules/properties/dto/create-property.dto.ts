import { IsInt, IsOptional, IsString, MaxLength, Min, MinLength } from 'class-validator';

export class CreatePropertyDto {
  @IsInt()
  categoryId: number;

  @IsString() @MinLength(1) @MaxLength(64)
  value: string;             

  @IsOptional() @IsString()
  description?: string;

  @IsOptional() @IsInt() @Min(1)
  position?: number;
}