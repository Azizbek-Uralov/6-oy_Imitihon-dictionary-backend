import { ApiProperty } from '@nestjs/swagger';
import { swaggerExamples } from '../../../../common/swagger/examples';
export class PermissionResponseDto {
  @ApiProperty({ description: 'Ruxsat identifikatori', example: 1 }) id: number;
  @ApiProperty({ description: 'Resurs nomi', example: 'word' }) resource: string;
  @ApiProperty({ description: 'Amal nomi', example: 'create' }) action: string;
  @ApiProperty({ description: 'Tavsif', example: 'So‘z yaratish huquqi', nullable: true }) description: string | null;
}
