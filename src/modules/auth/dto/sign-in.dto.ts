import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, MinLength } from "class-validator";

export class SignInDto {
    @IsString()
    @MinLength(1)
  @ApiProperty({ description: 'Foydalanuvchi nomi', example: 'aziz', minLength: 1 })
    login: string;

    @IsString()
    @MinLength(1)
  @ApiProperty({ description: 'Hisob paroli', example: 'Azizbek2026', minLength: 1 })
    password: string;
}