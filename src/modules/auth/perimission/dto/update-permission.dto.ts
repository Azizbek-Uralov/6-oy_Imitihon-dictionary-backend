import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
// permission/dto/update-permission.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreatePermissionDto } from './create-permission.dto';

export class UpdatePermissionDto extends PartialType(CreatePermissionDto) {}