import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PartialType } from '@nestjs/swagger';
import { CreateLanguageDto } from './create-language';

export class UpdateLanguageDto extends PartialType(CreateLanguageDto) {}
