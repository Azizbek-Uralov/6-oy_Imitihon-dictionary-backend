import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';

export class SessionResponseDto {
  @ApiProperty({ description: 'Foydalanuvchi ruxsatlari', example: [...swaggerExamples.permissions] }) permissions: string[];
}

export class RoleSummaryResponseDto {
  @ApiProperty({ description: 'Rol identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Rol nomi', example: 'admin' }) title: string;
}

export class UserProfileResponseDto {
  @ApiProperty({ description: 'Foydalanuvchi identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Foydalanuvchi nomi', example: 'aziz' }) username: string;
  @ApiProperty({ description: 'Ism', example: 'Aziz' }) firstName: string;
  @ApiProperty({ description: 'Familiya', example: 'Oralov' }) lastName: string;
  @ApiProperty({ description: 'Profil rasmi manzili', example: '' }) profileImage: string;
  @ApiProperty({ description: 'Jins', example: 'male', enum: ['male', 'female'] }) gender: 'male' | 'female';
  @ApiProperty({ description: 'Tug‘ilgan sana', example: '2000-05-21', format: 'date' }) birthDate: string;
  @ApiProperty({ description: 'Telefon raqami', example: '+998901234567' }) phoneNumber: string;
  @ApiProperty({ description: 'Foydalanuvchining rollari', type: [RoleSummaryResponseDto], example: [swaggerExamples.user.roles[0]] }) roles: RoleSummaryResponseDto[];
  @ApiProperty({ description: 'Foydalanuvchi ruxsatlari', example: [...swaggerExamples.permissions] }) permissions: string[];
}

export class RoleResponseDto {
  @ApiProperty({ description: 'Rol identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Rol nomi', example: 'admin' }) title: string;
  @ApiProperty({ description: 'Rol tavsifi', example: 'Administrator roli', nullable: true }) description: string | null;
}

export class PermissionResponseDto {
  @ApiProperty({ description: 'Ruxsat identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Resurs nomi', example: 'word' }) resource: string;
  @ApiProperty({ description: 'Amal nomi', example: 'create' }) action: string;
  @ApiProperty({ description: 'Ruxsat tavsifi', example: 'So‘z yaratish huquqi', nullable: true }) description: string | null;
}
