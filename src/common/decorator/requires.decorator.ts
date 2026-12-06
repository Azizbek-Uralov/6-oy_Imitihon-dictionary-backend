import { SetMetadata } from '@nestjs/common';

export const REQUIRES_KEY = 'permission';
export const Requires = (...permissions: string[]) =>
  SetMetadata(REQUIRES_KEY, permissions);
