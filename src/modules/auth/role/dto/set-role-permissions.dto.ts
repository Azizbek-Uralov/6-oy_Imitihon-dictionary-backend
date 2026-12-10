import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsInt } from 'class-validator';

export class SetRolePermissionsDto {
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @ApiProperty({ description: 'Lug‘at ma’lumoti: permissionIds', example: [1, 2], type: [Number] })
  permissionIds: number[];
}