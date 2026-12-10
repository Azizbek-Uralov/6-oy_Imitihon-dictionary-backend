import { Body, Controller, Get, HttpCode, Post, Res } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import { Cookies } from '../../common/decorator/cookies.decorator';
import { CookieName } from '../../common/enum/cookie-name.enum';
import type { RequestUser } from '../../common/interface/request-user.interface';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('sign-in')
  @ApiOperation({ summary: 'Tizimga kirish', description: 'Login va parol bilan sessiya ochish.' })
  @ApiResponse({ status: 200, description: 'access_token va refresh_token cookie o‘rnatiladi; javobda permissions qaytadi.', headers: { 'Set-Cookie': { description: 'HttpOnly access_token va refresh_token cookie’lari', schema: { type: 'string' } } }, schema: { example: { permissions: ['word:get-all'] } } })
  @HttpCode(200)
  signIn(@Body() dto: SignInDto, @Res({ passthrough: true }) res: Response) {
    return this.service.signIn(dto, res);
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Tokenni yangilash', description: 'Refresh cookie orqali sessiyani yangilash.' })
  @ApiResponse({ status: 200, description: 'Yangi cookie’lar o‘rnatiladi va permissions qaytadi.', headers: { 'Set-Cookie': { description: 'Yangi HttpOnly token cookie’lari', schema: { type: 'string' } } }, schema: { example: { permissions: ['word:get-all'] } } })
  @HttpCode(200)
  refresh(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.refresh(refreshToken, res);
  }

  @Post('sign-out')
  @ApiOperation({ summary: 'Tizimdan chiqish', description: 'Refresh cookie orqali sessiyani yopish.' })
  @ApiResponse({ status: 200, description: 'Sessiya yopiladi.', schema: { example: { message: 'Chiqildi' } } })
  @HttpCode(200)
  signOut(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.signOut(refreshToken, res);
  }

  @Get('me')
  @ApiOperation({ summary: 'Profilni ko‘rish', description: 'Joriy foydalanuvchi profilini olish.' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  me(@CurrentUser() user: RequestUser) {
    return this.service.me(user.id);
  }
}
