import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class FindUsersDto extends PaginationDto {
  @IsOptional() @IsString()
  @ApiPropertyOptional({ description: 'Qidiruv matni', example: 'book' })
  search?: string;

  @IsOptional() @Type(() => Number) @IsInt()
  @ApiPropertyOptional({ description: 'Lug‘at ma’lumoti: roleId', example: 1 })
  roleId?: number;
}