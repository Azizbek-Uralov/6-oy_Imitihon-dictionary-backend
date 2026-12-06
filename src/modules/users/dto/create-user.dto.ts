
import {
  IsDate,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
  Length,
} from 'class-validator';
import { Gender } from '../../../../generated/prisma/enums';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 64)
  username!: string;

  @IsString()
  @IsNotEmpty()
  first_name!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsString()
  @IsNotEmpty()
  profileImage!: string;

  @IsString()
  @IsNotEmpty()
  gender!: Gender;

  @IsDate()
  @IsNotEmpty()
  birthDate!: Date;

  @IsStrongPassword()
  @IsString()
  @IsNotEmpty()
  password!: string;

  @IsPhoneNumber('UZ')
  @IsString()
  @IsNotEmpty()
  phoneNumber!: string;
}
