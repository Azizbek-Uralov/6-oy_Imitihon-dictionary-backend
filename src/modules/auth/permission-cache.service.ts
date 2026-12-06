import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import * as cacheManager from 'cache-manager';

@Injectable()
export class PerimissionCacheService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(CACHE_MANAGER) private readonly cache: cacheManager.Cache,
  ) {}
  private key(userId: number) {
    return `permission:${userId}`;
  }

  async getUserPermissions(userId: number): Promise<string[]> {
    const cached = await this.cache.get<string[]>(this.key(userId));
    if (cached) return cached;

    const rows = await this.prisma.permission.findMany({
      where: {
        roles: {
          some: {
            role: {
              users: {
                some: {
                  userId,
                },
              },
            },
          },
        },
      },
      select: { resource: true, action: true },
    });
    const perimissions = [
      ...new Set(rows.map((p) => `${p.resource}:${p.action}`)),
    ];
    await this.cache.set(this.key(userId), perimissions);
    return perimissions;
  }

  async invalidate(userId: number) {
    await this.cache.del(this.key(userId));
  }

  async invalidateByRole(roleId: number) {
    const rows = await this.prisma.userRole.findMany({
      where: { roleId },
      select: { userId: true },
    });
    await Promise.all(rows.map((r) => this.invalidate(r.userId)));
  }

  async invalidateByPermission(permissionId: number) {
    const rows = await this.prisma.userRole.findMany({
      where: { role: { permissions: { some: { permissionId } } } },
      select: { userId: true },
      distinct: ['userId'],
    });
    await Promise.all(rows.map((r) => this.invalidate(r.userId)));
  }
}
