import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class MeaningResponseDto {
  @ApiProperty({ description: 'Ma’no identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'So‘z identifikatori', example: 1 }) wordId: number;
  @ApiProperty({ description: 'Qisqa tarjima', example: 'kitob', nullable: true }) shortValue: string | null;
  @ApiProperty({ description: 'Ma’no matni', example: 'Yozuv va rasmlar saqlanadigan nashr.' }) value: string;
  @ApiProperty({ description: 'Normallashtirilgan qiymat', example: 'kitob', nullable: true }) normalizedValue: string | null;
  @ApiProperty({ description: 'Qo‘shimcha izoh', example: '', nullable: true }) notes: string | null;
  @ApiProperty({ description: 'CEFR darajasi', example: 'a1', enum: ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'], nullable: true }) cefrLevel: string | null;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
  @ApiProperty({ description: 'Misollar soni', example: { examples: 1 } }) _count: { examples: number };
}
export class MeaningDetailResponseDto {
  @ApiProperty({ description: 'Ma’no identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'So‘z identifikatori', example: 1 }) wordId: number;
  @ApiProperty({ description: 'Qisqa tarjima', example: 'kitob', nullable: true }) shortValue: string | null;
  @ApiProperty({ description: 'Ma’no matni', example: 'Yozuv va rasmlar saqlanadigan nashr.' }) value: string;
  @ApiProperty({ description: 'Normallashtirilgan qiymat', example: 'kitob', nullable: true }) normalizedValue: string | null;
  @ApiProperty({ description: 'Qo‘shimcha izoh', example: '', nullable: true }) notes: string | null;
  @ApiProperty({ description: 'CEFR darajasi', example: 'a1', enum: ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'], nullable: true }) cefrLevel: string | null;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
  @ApiProperty({ description: 'Tegishli so‘z', example: { id: 1, value: 'book', dictionaryId: 1 } }) word: object;
  @ApiProperty({ description: 'Ma’noga tegishli misollar', example: [{ ...swaggerExamples.example }] }) examples: object[];
}
