import { ApiProperty } from '@nestjs/swagger';
export class PropertyResponseDto {
  @ApiProperty({ description: 'Xususiyat identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Kategoriya identifikatori', example: 1 }) categoryId: number;
  @ApiProperty({ description: 'Xususiyat qiymati', example: 'qizil' }) value: string;
  @ApiProperty({ description: 'Tavsif', example: 'Qizil rang', nullable: true }) description: string | null;
  @ApiProperty({ description: 'Tartib raqami', example: 1 }) position: number;
}
export class PropertyDetailResponseDto extends PropertyResponseDto {
  @ApiProperty({ description: 'Xususiyat kategoriyasi', example: { id: 1, title: 'Rang', languageId: 2 } }) category: object;
}
