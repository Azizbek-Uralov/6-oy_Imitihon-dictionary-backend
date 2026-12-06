import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Cookies = createParamDecorator(
  (name: string, ctx: ExecutionContext): string | undefined =>
    ctx.switchToHttp().getRequest().cookies?.[name],
);
