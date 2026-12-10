import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
import { PaginationMetaResponseDto } from '../../../common/swagger/paginated-response.dto';
export class WordResponseDto {
  @ApiProperty({ description: 'So‘z identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Lug‘at identifikatori', example: 1 }) dictionaryId: number;
  @ApiProperty({ description: 'So‘z turkumi identifikatori', example: 1 }) partOfSpeechId: number;
  @ApiProperty({ description: 'So‘z', example: 'book' }) value: string;
  @ApiProperty({ description: 'Normallashtirilgan so‘z', example: 'book' }) normalizedValue: string;
  @ApiProperty({ description: 'So‘z turkumi', example: swaggerExamples.word.partOfSpeech }) partOfSpeech: object;
  @ApiProperty({ description: 'Bog‘langan ma’nolar soni', example: { meanings: 1 } }) _count: { meanings: number };
}
export class WordDetailResponseDto {
  @ApiProperty({ description: 'So‘z identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Lug‘at identifikatori', example: 1 }) dictionaryId: number;
  @ApiProperty({ description: 'So‘z turkumi identifikatori', example: 1 }) partOfSpeechId: number;
  @ApiProperty({ description: 'So‘z', example: 'book' }) value: string;
  @ApiProperty({ description: 'Normallashtirilgan so‘z', example: 'book' }) normalizedValue: string;
  @ApiProperty({ description: 'Lug‘at', example: { id: 1, title: 'English–Uzbek', sourceLanguageId: 1, targetLanguageId: 2 } }) dictionary: object;
  @ApiProperty({ description: 'So‘z ma’nolari va ularga tegishli misollar', example: [{ ...swaggerExamples.meaning, examples: [swaggerExamples.example] }] }) meanings: object[];
  @ApiProperty({ description: 'Talaffuzlar va kategoriyalar', example: [{ ...swaggerExamples.pronunciation, category: { id: 1, title: 'IPA' } }] }) pronunciations: object[];
}
export class WordPageResponseDto {
  @ApiProperty({ description: 'So‘zlar', type: [WordResponseDto], example: [swaggerExamples.word] }) items: WordResponseDto[];
  @ApiProperty({ description: 'Sahifalash ma’lumotlari', example: swaggerExamples.pageMeta }) meta: PaginationMetaResponseDto;
}
