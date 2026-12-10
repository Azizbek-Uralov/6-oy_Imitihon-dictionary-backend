import { ApiProperty } from '@nestjs/swagger';
export class PronunciationCategoryResponseDto {
  @ApiProperty({ description: 'Talaffuz kategoriyasi identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Til identifikatori', example: 1 }) languageId: number;
  @ApiProperty({ description: 'Kategoriya nomi', example: 'IPA' }) title: string;
  @ApiProperty({ description: 'Tavsif', example: 'Xalqaro fonetik alifbo', nullable: true }) description: string | null;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
}
export class PronunciationCategoryDetailResponseDto extends PronunciationCategoryResponseDto {
  @ApiProperty({ description: 'Kategoriya tili', example: { id: 1, title: 'English', shortCode: 'en' } }) language: object;
}
