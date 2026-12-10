import { applyDecorators } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

export type ApiErrorStatus = 400 | 401 | 403 | 404 | 409;
export type ApiErrorExample = { status: ApiErrorStatus; message: string | string[] };

const errorTitle: Record<ApiErrorStatus, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
};

export function ApiErrors(...errors: ApiErrorExample[]) {
  return applyDecorators(
    ...errors.map(({ status, message }) =>
      ApiResponse({
        status,
        description: Array.isArray(message) ? message.join('; ') : message,
        schema: {
          example: { statusCode: status, message, error: errorTitle[status] },
        },
      }),
    ),
  );
}
