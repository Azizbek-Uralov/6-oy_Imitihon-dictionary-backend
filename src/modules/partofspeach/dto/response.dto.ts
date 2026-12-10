import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class PartOfSpeechResponseDto {
  @ApiProperty({ description: 'So‘z turkumi identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til identifikatori', example: 1 }) languageId: number;
  @ApiProperty({ description: 'So‘z turkumi nomi', example: 'Noun' }) title: string;
  @ApiProperty({ description: 'Qisqa nom', example: 'n.', nullable: true }) shortTitle: string | null;
  @ApiProperty({ description: 'Tavsif', example: 'Ot', nullable: true }) description: string | null;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
}
export class PartOfSpeechPropertiesResponseDto {
  @ApiProperty({ description: 'So‘z turkumi identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'So‘z turkumi nomi', example: 'Noun' }) title: string;
  @ApiProperty({ description: 'So‘z turkumiga biriktirilgan xususiyat kategoriyalari', type: 'array', example: [{ id: 1, title: 'Rang', properties: [{ id: 1, value: 'qizil' }] }] }) propertyCategories: object[];
}
export class PartOfSpeechPropertyCategoryResponseDto {
  @ApiProperty({ description: 'Kategoriya identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til identifikatori', example: 2 }) languageId: number;
  @ApiProperty({ description: 'Kategoriya nomi', example: 'Rang' }) title: string;
  @ApiProperty({ description: 'Kategoriya tavsifi', example: 'Rang xususiyatlari', nullable: true }) description: string | null;
  @ApiProperty({ description: 'O‘zaro istisno holati', example: false }) isMutuallyExclusive: boolean;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
  @ApiProperty({ description: 'Kategoriyadagi xususiyatlar', example: [{ id: 1, categoryId: 1, value: 'qizil', description: 'Qizil rang', position: 1 }] }) properties: object[];
}
