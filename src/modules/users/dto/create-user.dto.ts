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
  username: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  firstName: string;

  @IsString()
  @MinLength(1)
  @MaxLength(32)
  lastName: string;

  @IsOptional()
  @IsString()
  @MaxLength(256)
  profileImage?: string;

  @IsIn(GENDERS)
  gender: Gender;

  @IsDateString()
  birthDate: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  password: string;

  @IsString()
  @MinLength(5)
  @MaxLength(32)
  phoneNumber: string;
}
