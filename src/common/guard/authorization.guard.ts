import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRES_KEY } from '../decorator/requires.decorator';
import { PerimissionCacheService } from '../../modules/auth/permission-cache.service';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly permissions: PerimissionCacheService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndMerge<string[]>(REQUIRES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (required.length === 0) return true;

    const user = context.switchToHttp().getRequest().user;
    if (!user) throw new ForbiddenException('Foydalanuvchi aniqlanmadi');

    const granted = new Set(await this.permissions.getUserPermissions(user.id));

    for (const permission of required) {
      if (!granted.has(permission)) {
        throw new ForbiddenException("Sizda bu amal uchun ruxsat yo'q");
      }
    }
    return true;
  }
}
