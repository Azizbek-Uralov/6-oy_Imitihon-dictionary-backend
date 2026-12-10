import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class LanguageResponseDto {
  @ApiProperty({ description: 'Til identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til nomi', example: 'English' }) title: string;
  @ApiProperty({ description: 'Tilning o‘z nomi', example: 'English' }) nativeTitle: string;
  @ApiProperty({ description: 'Til kodi', example: 'en', maxLength: 8 }) shortCode: string;
  @ApiProperty({ description: 'Yozuv yo‘nalishi o‘ngdan chapga ekanligi', example: false }) isRtl: boolean;
}
export class LanguageDeleteResponseDto {
  @ApiProperty({ description: 'Til o‘chirilganini bildiruvchi xabar', example: "Til o'chirildi" }) mesage: string;
}
