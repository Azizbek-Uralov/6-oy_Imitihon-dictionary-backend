import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { env } from './config';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

export class App {
  static async main() {
    const app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('/api/v1/')
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.use(cookieParser())
    app.enableCors({
      origin: env.FRONTEND_URL,  // productionda o'zagartirish kerak
      credientals: true
    })
    app.listen(env.PORT, () =>
      console.log('Server listening on PORT', env.PORT),
    );
  }
}
