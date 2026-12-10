import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
import { PaginationMetaResponseDto } from '../../../common/swagger/paginated-response.dto';

export class UserRoleResponseDto {
  @ApiProperty({ description: 'Rol identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Rol nomi', example: 'admin' }) title: string;
}
export class UserResponseDto {
  @ApiProperty({ description: 'Foydalanuvchi identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Foydalanuvchi nomi', example: 'aziz' }) username: string;
  @ApiProperty({ description: 'Ism', example: 'Aziz' }) firstName: string;
  @ApiProperty({ description: 'Familiya', example: 'Oralov' }) lastName: string;
  @ApiProperty({ description: 'Profil rasmi manzili', example: '' }) profileImage: string;
  @ApiProperty({ description: 'Jins', example: 'male', enum: ['male', 'female'] }) gender: 'male' | 'female';
  @ApiProperty({ description: 'Tug‘ilgan sana', example: '2000-05-21', format: 'date' }) birthDate: string;
  @ApiProperty({ description: 'Telefon raqami', example: '+998901234567' }) phoneNumber: string;
  @ApiProperty({ description: 'Foydalanuvchining rollari', type: [UserRoleResponseDto], example: [swaggerExamples.user.roles[0]] }) roles: UserRoleResponseDto[];
}
export class UserPageResponseDto {
  @ApiProperty({ description: 'Foydalanuvchilar', type: [UserResponseDto], example: [swaggerExamples.user] }) items: UserResponseDto[];
  @ApiProperty({ description: 'Sahifalash ma’lumotlari', type: PaginationMetaResponseDto, example: swaggerExamples.pageMeta }) meta: PaginationMetaResponseDto;
}
