import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsInt } from 'class-validator';

export class AssignRolesDto {
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @ApiProperty({ description: 'Lug‘at ma’lumoti: roleIds', example: [1, 2], type: [Number] })
  roleIds: number[];
}
