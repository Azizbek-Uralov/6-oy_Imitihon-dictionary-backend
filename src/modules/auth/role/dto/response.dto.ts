import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../../common/swagger/examples';
import { PermissionResponseDto } from '../../perimission/dto/response.dto';

export class RoleResponseDto {
  @ApiProperty({ description: 'Rol identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Rol nomi', example: 'admin' }) title: string;
  @ApiProperty({ description: 'Rol tavsifi', example: 'Administrator roli', nullable: true }) description: string | null;
}
export class RoleDetailResponseDto extends RoleResponseDto {
  @ApiProperty({ description: 'Rol ruxsatlari', type: [PermissionResponseDto], example: [swaggerExamples.permission] }) permissions: PermissionResponseDto[];
}
