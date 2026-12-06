import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePermissionDto {
  @IsString()
  @MinLength(1)
  @MaxLength(32)
  resource: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  action: string;

  @IsOptional()
  @IsString()
  description?: string;
}
