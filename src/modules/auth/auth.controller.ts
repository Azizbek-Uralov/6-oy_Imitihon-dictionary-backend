// import { Body, Controller, Get, HttpCode, Post } from "@nestjs/common";
// import { AuthService } from "./auth.service";
// import { SignInDto } from "./dto/sign-in.dto";
// import { CurrentUser } from "../../common/decorator/current-user.decorator";
// import * as requestUserInterface from "../../common/interface/request-user.interface";

// @Controller('auth')
// export class AuthController{
//     constructor(private readonly service: AuthService){}

//     @Post('signin')
//     @HttpCode(200)
//     signIn(@Body() dto: SignInDto){
//         return this.service.signIn(dto);
//     }

//     @Get('me')
//     me(@CurrentUser() user: requestUserInterface.RequestUser){
//         return this.service.me(user.id)
//     }
// }

// modules/auth/auth.controller.ts
import { Body, Controller, Get, HttpCode, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import { Cookies } from '../../common/decorator/cookies.decorator';
import { CookieName } from '../../common/enum/cookie-name.enum';
import type { RequestUser } from '../../common/interface/request-user.interface';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('sign-in')
  @HttpCode(200)
  signIn(@Body() dto: SignInDto, @Res({ passthrough: true }) res: Response) {
    return this.service.signIn(dto, res);
  }

  @Post('refresh')
  @HttpCode(200)
  refresh(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.refresh(refreshToken, res);
  }

  @Post('sign-out')
  @HttpCode(200)
  signOut(
    @Cookies(CookieName.RefreshToken) refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.service.signOut(refreshToken, res);
  }

  @Get('me')
  me(@CurrentUser() user: RequestUser) {
    return this.service.me(user.id);
  }
}