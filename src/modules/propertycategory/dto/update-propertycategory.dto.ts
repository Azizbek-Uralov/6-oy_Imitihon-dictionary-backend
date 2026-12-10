import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PartialType } from '@nestjs/swagger';
import { CreatePropertycategoryDto } from './create-propertycategory.dto';

export class UpdatePropertycategoryDto extends PartialType(CreatePropertycategoryDto) {}
