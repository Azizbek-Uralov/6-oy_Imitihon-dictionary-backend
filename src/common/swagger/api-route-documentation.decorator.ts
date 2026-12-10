import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import type { ApiResponseOptions } from '@nestjs/swagger';
import type { Type } from '@nestjs/common';
import { ApiErrorExample, ApiErrors } from './api-errors.decorator';

export function ApiRouteDocumentation(
  status: number,
  model: Type<unknown> | undefined,
  example: unknown,
  errors: ApiErrorExample[],
  isArray = false,
  headers?: ApiResponseOptions['headers'],
) {
  return (target: object, key: string | symbol, descriptor: PropertyDescriptor) => {
    Reflect.defineMetadata('swagger/apiResponse', {}, descriptor.value);
    if (model) ApiExtraModels(model)(target, key, descriptor);
    ApiResponse({
      status,
      description: 'Muvaffaqiyatli javob',
      ...(model ? { schema: isArray
        ? { type: 'array', items: { $ref: getSchemaPath(model) } }
        : { $ref: getSchemaPath(model) } } : {}),
      ...(model ? { examples: { namunaviyJavob: { summary: 'Namuna', value: example } } } : {}),
      ...(headers ? { headers } : {}),
    })(target, key, descriptor);
    const documentedErrors = errors.map((error) => {
      if (
        error.status === 400 &&
        typeof error.message === 'string' &&
        /\bmust be\b|\bmust be longer\b|\bmust be shorter\b|\bshould not be empty\b|\bmust be an array\b/.test(error.message)
      ) {
        return { ...error, message: [error.message] };
      }
      return error;
    });
    ApiErrors(...documentedErrors)(target, key, descriptor);
    return descriptor;
  };
}
