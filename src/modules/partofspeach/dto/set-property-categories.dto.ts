import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsInt } from 'class-validator';

export class SetPropertyCategoriesDto {
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @ApiProperty({ description: 'Lug‘at ma’lumoti: propertyCategoryIds', example: [1, 2], type: [Number] })
  propertyCategoryIds: number[];
}