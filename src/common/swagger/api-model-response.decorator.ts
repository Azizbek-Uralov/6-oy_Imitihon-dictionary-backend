import { applyDecorators } from '@nestjs/common';
import type { Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';

export function ApiModelResponse(
  status: number,
  model: Type<unknown>,
  example: unknown,
  isArray = false,
) {
  const modelSchema = { $ref: getSchemaPath(model) };
  return applyDecorators(
    ApiExtraModels(model),
    ApiResponse({
      status,
      description: 'Muvaffaqiyatli javob',
      schema: isArray ? { type: 'array', items: modelSchema } : modelSchema,
      examples: { namunaviyJavob: { summary: 'Namuna', value: example } },
    }),
  );
}
