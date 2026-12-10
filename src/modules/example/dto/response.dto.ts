import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../common/swagger/examples';
export class ExampleResponseDto {
  @ApiProperty({ description: 'Misol identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Ma’no identifikatori', example: 1 }) meaningId: number;
  @ApiProperty({ description: 'Misol jumlasi', example: 'I read a book every week.' }) value: string;
  @ApiProperty({ description: 'Misolning tarjimasi yoki ishlatilishi', example: 'Men har hafta kitob o‘qiyman.' }) usage: string;
}
export class ExampleDetailResponseDto extends ExampleResponseDto {
  @ApiProperty({ description: 'Tegishli ma’no', example: { id: 1, wordId: 1, shortValue: 'kitob' } }) meaning: object;
}
