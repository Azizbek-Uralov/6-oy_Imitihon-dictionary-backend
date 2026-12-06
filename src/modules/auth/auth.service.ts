// import {
//   Injectable,
//   NotFoundException,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { PrismaService } from '../../config/prisma/prisma.service';
// import { JwtService } from '@nestjs/jwt';
// import { PerimissionCacheService } from './permission-cache.service';
// import { SignInDto } from './dto/sign-in.dto';
// import { Crypt } from '../../infrastructure/Crypt';

// @Injectable()
// export class AuthService {
//   constructor(
//     private readonly prisma: PrismaService,
//     private readonly jwt: JwtService,
//     private readonly permissionCache: PerimissionCacheService,
//   ) {}

//   async signIn(dto: SignInDto) {
//     const user = await this.prisma.user.findUnique({
//       where: { username: dto.login },
//     });

//     const isValid = user
//       ? await Crypt.compare(dto.password, user.password)
//       : false;
//     if (!user || !isValid) {
//       throw new UnauthorizedException("Login yoki parol noto'g'ri.");
//     }

//     const accessToken = await this.jwt.signAsync({ id: user.id });
//     const permissions = await this.permissionCache.getUserPermissions(user.id);

//     return { accessToken, permissions };
//   }

//   async me(userId: number) {
//     const user = await this.prisma.user.findUnique({
//       where: { id: userId },
//       select: {
//         id: true,
//         username: true,
//         firstName: true,
//         lastName: true,
//         profileImage: true,
//         gender: true,
//         birthDate: true,
//         phoneNumber: true,
//         roles: { select: { role: { select: { id: true, title: true } } } },
//       },
//     });

//     if (!user) throw new NotFoundException('Foydalanuvchi topilmadi.');

//     const { roles, ...profile } = user;
//     const permissions = await this.permissionCache.getUserPermissions(userId);

//     return {
//       ...profile,
//       roles: roles.map((ur) => ur.role),
//       permissions,
//     };
//   }
// }

// modules/auth/auth.service.ts
import { randomUUID } from 'crypto';
import {
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { JwtService } from '@nestjs/jwt';
import type { Response } from 'express';
import { PrismaService } from '../../config/prisma/prisma.service';
import { env } from '../../config';
import { Crypt } from '../../infrastructure/Crypt';
import { Cookie } from '../../infrastructure/Cookie';
import { CookieName } from '../../common/enum/cookie-name.enum';
import { PerimissionCacheService } from './permission-cache.service';
import { SignInDto } from './dto/sign-in.dto';

const REFRESH_COOKIE_PATH = '/auth';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly permissionCache: PerimissionCacheService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  async signIn(dto: SignInDto, res: Response) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.login },
    });

    const isValid = user
      ? await Crypt.compare(dto.password, user.password)
      : false;
    if (!user || !isValid) {
      throw new UnauthorizedException("Login yoki parol noto'g'ri");
    }

    return this.issueSession(user.id, res);
  }

  async refresh(refreshToken: string | undefined, res: Response) {
    if (!refreshToken)
      throw new UnauthorizedException('Refresh token topilmadi');

    const payload = await this.verifyRefresh(refreshToken);

    const key = this.refreshKey(payload.id, payload.jti);
    if (!(await this.cache.get(key))) {
      throw new UnauthorizedException(
        'Refresh token bekor qilingan yoki allaqachon ishlatilgan',
      );
    }
    await this.cache.del(key);

    const user = await this.prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true },
    });
    if (!user) throw new UnauthorizedException('Foydalanuvchi topilmadi');

    return this.issueSession(user.id, res);
  }

  async signOut(refreshToken: string | undefined, res: Response) {
    if (refreshToken) {
      const payload = await this.verifyRefresh(refreshToken);
      await this.cache.del(this.refreshKey(payload.id, payload.jti));
    }

    Cookie.clear(res, CookieName.AccessToken);
    Cookie.clear(res, CookieName.RefreshToken, REFRESH_COOKIE_PATH);
    return { message: 'Chiqildi' };
  }

  async me(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
        profileImage: true,
        gender: true,
        birthDate: true,
        phoneNumber: true,
        roles: { select: { role: { select: { id: true, title: true } } } },
      },
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');

    const { roles, ...profile } = user;
    const permissions = await this.permissionCache.getUserPermissions(userId);

    return { ...profile, roles: roles.map((ur) => ur.role), permissions };
  }

  private refreshKey(userId: number, jti: string) {
    return `refresh:${userId}:${jti}`;
  }

  private ttl(token: string): number {
    const { exp } = this.jwt.decode(token) as { exp: number };
    return exp * 1000 - Date.now();
  }

  private async verifyRefresh(
    token: string,
  ): Promise<{ id: number; jti: string }> {
    try {
      return await this.jwt.verifyAsync(token, {
        secret: env.JWT_REFRESH_SECRET,
      });
    } catch {
      throw new UnauthorizedException(
        "Refresh token yaroqsiz yoki muddati o'tgan",
      );
    }
  }

  private async issueSession(userId: number, res: Response) {
    const accessToken = await this.jwt.signAsync({ id: userId });

    const jti = randomUUID();
    const refreshToken = await this.jwt.signAsync(
      { id: userId, jti },
      {
        secret: env.JWT_REFRESH_SECRET,
        expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
      },
    );

    const refreshTtl = this.ttl(refreshToken);
    await this.cache.set(this.refreshKey(userId, jti), true, refreshTtl);

    Cookie.set(res, CookieName.AccessToken, accessToken, this.ttl(accessToken));
    Cookie.set(
      res,
      CookieName.RefreshToken,
      refreshToken,
      refreshTtl,
      REFRESH_COOKIE_PATH,
    );

    return {
      permissions: await this.permissionCache.getUserPermissions(userId),
    };
  }
}
