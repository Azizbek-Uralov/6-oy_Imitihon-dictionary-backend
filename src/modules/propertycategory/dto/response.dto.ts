import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class PropertyCategoryResponseDto {
  @ApiProperty({ description: 'Kategoriya identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til identifikatori', example: 2 }) languageId: number;
  @ApiProperty({ description: 'Kategoriya nomi', example: 'Rang' }) title: string;
  @ApiProperty({ description: 'Kategoriya tavsifi', example: 'Rang xususiyatlari', nullable: true }) description: string | null;
  @ApiProperty({ description: 'O‘zaro istisno holati', example: false }) isMutuallyExclusive: boolean;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
  @ApiProperty({ description: 'Kategoriyadagi xususiyatlar soni', example: { properties: 1 } }) _count: { properties: number };
}
export class PropertyCategoryDetailResponseDto {
  @ApiProperty({ description: 'Kategoriya identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til identifikatori', example: 2 }) languageId: number;
  @ApiProperty({ description: 'Kategoriya nomi', example: 'Rang' }) title: string;
  @ApiProperty({ description: 'Kategoriya tavsifi', example: 'Rang xususiyatlari', nullable: true }) description: string | null;
  @ApiProperty({ description: 'O‘zaro istisno holati', example: false }) isMutuallyExclusive: boolean;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
  @ApiProperty({ description: 'Kategoriya tili', example: { id: 2, title: 'Uzbek', shortCode: 'uz' } }) language: object;
  @ApiProperty({ description: 'Kategoriyadagi xususiyatlar', example: [{ id: 1, categoryId: 1, value: 'qizil', description: 'Qizil rang', position: 1 }] }) properties: object[];
  @ApiProperty({ description: 'Bog‘langan so‘z turkumlari', example: [{ id: 1, title: 'Noun', shortTitle: 'n.' }] }) partsOfSpeech: object[];
}
