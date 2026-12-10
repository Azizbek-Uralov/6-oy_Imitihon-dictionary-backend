import { ApiProperty } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ description: 'Amal natijasi xabari', example: 'Yozuv o‘chirildi' })
  message: string;
}
