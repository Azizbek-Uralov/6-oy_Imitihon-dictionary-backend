import { ArrayUnique, IsArray, IsInt } from 'class-validator';

export class SetPropertyCategoriesDto {
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  propertyCategoryIds: number[];
}