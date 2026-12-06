import { CookieOptions, Response } from 'express';
import { env } from '../config';

export class Cookie {
  private static options(path: string): CookieOptions {
    return {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax',
      path,
    };
  }

  static set(
    res: Response,
    name: string,
    value: string,
    maxAgeMs: number,
    path = '/',
  ) {
    res.cookie(name, value, { ...this.options(path), maxAge: maxAgeMs });
  }

  static clear(res: Response, name: string, path = '/') {
    res.clearCookie(name, this.options('path'));
  }
}
