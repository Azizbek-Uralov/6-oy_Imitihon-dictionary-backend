import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @MinLength(1)
  @MaxLength(128)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}
