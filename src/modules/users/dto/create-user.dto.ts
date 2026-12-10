import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { GENDERS } from '../../../common/enum/gender';
import { Gender } from '../../../../generated/prisma/enums';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  @ApiProperty({ description: 'Foydalanuvchi nomi', example: 'aziz', minLength: 3, maxLength: 64 })
  username: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  @ApiProperty({ description: 'Foydalanuvchining ismi', example: 'Aziz', minLength: 1, maxLength: 32 })
  firstName: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  @ApiProperty({ description: 'Foydalanuvchining familiyasi', example: 'Oralov', minLength: 1, maxLength: 32 })
  lastName: string;

  @IsOptional()
  @IsString()
  @MaxLength(256)
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: profileImage', example: 'https://example.uz/avatar.png', maxLength: 256 })
  profileImage?: string;

  @IsIn(GENDERS)
  @ApiProperty({ description: 'Foydalanuvchining jinsi', example: 'male', enum: ['male', 'female'] })
  gender: Gender;

  @IsDateString()
  @ApiProperty({ description: 'Tug‘ilgan sana', example: '2000-05-21', format: 'date' })
  birthDate: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  @ApiProperty({ description: 'Hisob paroli', example: 'Azizbek2026', minLength: 8, maxLength: 64 })
  password: string;

  @IsString()
  @MinLength(5)
  @MaxLength(32)
  @ApiProperty({ description: 'Telefon raqami', example: '+998901234567', minLength: 5, maxLength: 32 })
  phoneNumber: string;
}
