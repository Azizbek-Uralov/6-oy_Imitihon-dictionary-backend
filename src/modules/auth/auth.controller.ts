import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { SessionResponseDto, UserProfileResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import { Body, Controller, Get, HttpCode, Post, Res } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiCookieAuth, ApiHeader } from '@nestjs/swagger';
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

  @ApiRouteDocumentation(200, SessionResponseDto, { permissions: swaggerExamples.permissions }, [{ status: 401, message: "Login yoki parol noto'g'ri" }, { status: 400, message: 'login must be longer than or equal to 1 characters' }], false, { 'Set-Cookie': { description: 'access_token va refresh_token cookie’lari', schema: { type: 'string' } } })
  @ApiErrors({ status: 401, message: "Login yoki parol noto'g'ri" }, { status: 400, message: 'login must be longer than or equal to 1 characters' })
  @Post('sign-in')
  @ApiOperation({ summary: 'Tizimga kirish', description: 'Login va parol bilan sessiya ochish.' })
  @ApiResponse({ status: 200, description: 'access_token va refresh_token cookie o‘rnatiladi; javobda permissions qaytadi.', headers: { 'Set-Cookie': { description: 'HttpOnly access_token va refresh_token cookie’lari', schema: { type: 'string' } } }, schema: { example: { permissions: ['word:get-all'] } } })
  @HttpCode(200)
  signIn(@Body() dto: SignInDto, @Res({ passthrough: true }) res: Response) {
    return this.service.signIn(dto, res);
  }

  @ApiRouteDocumentation(200, SessionResponseDto, { permissions: swaggerExamples.permissions }, [{ status: 401, message: 'Refresh token topilmadi' }], false, { 'Set-Cookie': { description: 'access_token va refresh_token cookie’lari', schema: { type: 'string' } } })
  @ApiErrors({ status: 401, message: 'Refresh token topilmadi' })
  @ApiHeader({ name: 'Cookie', description: 'Refresh token cookie', example: 'refresh_token=token-qiymati' })
  @Post('refresh')
  @ApiOperation({ summary: 'Tokenni yangilash', description: 'Refresh cookie orqali sessiyani yangilash.' })
@ApiHeader({ name: 'Cookie', description: 'Refresh cookie', example: 'refresh_token=eyJhbGciOi...' })
  @ApiResponse({ status: 200, description: 'Yangi cookie’lar o‘rnatiladi va permissions qaytadi.', headers: { 'Set-Cookie': { description: 'Yangi HttpOnly token cookie’lari', schema: { type: 'string' } } }, schema: { example: { permissions: ['word:get-all'] } } })
  @HttpCode(200)
  refresh(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.refresh(refreshToken, res);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: 'Chiqildi' }, [{ status: 401, message: "Refresh token yaroqsiz yoki muddati o'tgan" }], false)
  @ApiErrors({ status: 401, message: "Refresh token yaroqsiz yoki muddati o'tgan" })
  @ApiHeader({ name: 'Cookie', description: 'Refresh token cookie', example: 'refresh_token=token-qiymati' })
  @Post('sign-out')
  @ApiOperation({ summary: 'Tizimdan chiqish', description: 'Refresh cookie orqali sessiyani yopish.' })
@ApiHeader({ name: 'Cookie', description: 'Refresh cookie', example: 'refresh_token=eyJhbGciOi...' })
  @ApiResponse({ status: 200, description: 'Sessiya yopiladi.', schema: { example: { message: 'Chiqildi' } } })
  @HttpCode(200)
  signOut(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.signOut(refreshToken, res);
  }

  @ApiRouteDocumentation(200, UserProfileResponseDto, { ...swaggerExamples.user, permissions: swaggerExamples.permissions }, [{ status: 404, message: 'Foydalanuvchi topilmadi' }, { status: 401, message: "Token yaroqsiz yoki muddati o'tgan" }], false)
  @ApiErrors({ status: 404, message: 'Foydalanuvchi topilmadi' })
  @Get('me')
  @ApiOperation({ summary: 'Profilni ko‘rish', description: 'Joriy foydalanuvchi profilini olish.' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  me(@CurrentUser() user: RequestUser) {
    return this.service.me(user.id);
  }
}
