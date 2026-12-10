import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
import { PaginationMetaResponseDto } from '../../../common/swagger/paginated-response.dto';
export class DictionaryResponseDto {
  @ApiProperty({ description: 'Lug‘at identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Lug‘at nomi', example: 'English–Uzbek' }) title: string;
  @ApiProperty({ description: 'Lug‘at tavsifi', example: 'English so‘zlarining o‘zbekcha lug‘ati', nullable: true }) description: string | null;
  @ApiProperty({ description: 'Manba til identifikatori', example: 1 }) sourceLanguageId: number;
  @ApiProperty({ description: 'Maqsad til identifikatori', example: 2 }) targetLanguageId: number;
  @ApiProperty({ description: 'So‘zlar soni', example: 1 }) wordCount: number;
  @ApiProperty({ description: 'Faollik holati', example: true }) isActive: boolean;
  @ApiProperty({ description: 'Manba tili', example: swaggerExamples.dictionary.sourceLanguage }) sourceLanguage: object;
  @ApiProperty({ description: 'Maqsad tili', example: swaggerExamples.dictionary.targetLanguage }) targetLanguage: object;
}
export class DictionaryPageResponseDto {
  @ApiProperty({ description: 'Lug‘atlar', type: [DictionaryResponseDto], example: [swaggerExamples.dictionary] }) items: DictionaryResponseDto[];
  @ApiProperty({ description: 'Sahifalash ma’lumotlari', example: swaggerExamples.pageMeta }) meta: PaginationMetaResponseDto;
}
