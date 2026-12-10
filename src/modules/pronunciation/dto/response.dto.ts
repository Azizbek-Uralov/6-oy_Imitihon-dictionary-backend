import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class PronunciationResponseDto {
  @ApiProperty({ description: 'Talaffuz identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'So‘z identifikatori', example: 1 }) wordId: number;
  @ApiProperty({ description: 'Talaffuz kategoriyasi identifikatori', example: 1 }) categoryId: number;
  @ApiProperty({ description: 'Talaffuz yozuvi', example: '/bʊk/' }) value: string;
  @ApiProperty({ description: 'Audio manzili', example: null, nullable: true }) audio: string | null;
  @ApiProperty({ description: 'Talaffuz kategoriyasi', example: { id: 1, title: 'IPA' } }) category: object;
}
export class PronunciationDetailResponseDto extends PronunciationResponseDto {
  @ApiProperty({ description: 'Talaffuz tegishli bo‘lgan so‘z', example: { id: 1, value: 'book', dictionaryId: 1 } }) word: object;
}
