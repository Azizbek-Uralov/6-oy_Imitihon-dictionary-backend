import { ApiProperty } from '@nestjs/swagger';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import type { Type } from '@nestjs/common';

export class PaginationMetaResponseDto {
  @ApiProperty({ description: 'Jami yozuvlar soni', example: 1 }) total: number;
  @ApiProperty({ description: 'Joriy sahifa', example: 1 }) page: number;
  @ApiProperty({ description: 'Sahifadagi yozuvlar soni', example: 10 }) limit: number;
  @ApiProperty({ description: 'Sahifalar jami', example: 1 }) totalPages: number;
}

export class PaginatedResponseDto<T> {
  @ApiProperty({ description: 'Joriy sahifadagi yozuvlar', isArray: true, example: [{ id: 1 }] }) items: T[];
  @ApiProperty({ description: 'Sahifalash ma’lumotlari', type: PaginationMetaResponseDto }) meta: PaginationMetaResponseDto;
}

export function ApiPaginatedResponse<T>(
  status: number,
  itemModel: Type<T>,
  example: { items: T[]; meta: PaginationMetaResponseDto },
) {
  return applyPaginatedResponse(status, itemModel, example);
}

function applyPaginatedResponse<T>(
  status: number,
  itemModel: Type<T>,
  example: { items: T[]; meta: PaginationMetaResponseDto },
) {
  return (target: object, key: string | symbol, descriptor: PropertyDescriptor) => {
    ApiExtraModels(PaginatedResponseDto, PaginationMetaResponseDto, itemModel)(target, key, descriptor);
    ApiResponse({
      status,
      description: 'Sahifalangan javob',
      schema: {
        type: 'object',
        properties: {
          items: { type: 'array', items: { $ref: getSchemaPath(itemModel) } },
          meta: { $ref: getSchemaPath(PaginationMetaResponseDto) },
        },
      },
      examples: { sahifa: { summary: 'Namuna', value: example } },
    })(target, key, descriptor);
    return descriptor;
  };
}
