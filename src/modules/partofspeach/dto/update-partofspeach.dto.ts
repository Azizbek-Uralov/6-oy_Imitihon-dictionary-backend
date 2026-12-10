import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PartialType } from '@nestjs/swagger';
import { CreatePartofspeechDto } from './create-partofspeach.dto';

export class UpdatePartofspeachDto extends PartialType(CreatePartofspeechDto) {}
