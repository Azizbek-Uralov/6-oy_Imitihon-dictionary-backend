import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { env } from './config';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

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
      origin: env.FRONTEND_URL,
      credentials: true,  // productionda o'zagartirish kerak
    })
    if (env.NODE_ENV !== 'production') {
      const config = new DocumentBuilder()
        .setTitle('Dictionary API')
        .setDescription("Lug'at API. Avval POST /api/v1/auth/sign-in chaqiring. Brauzer httpOnly cookie'ni saqlab, shu origin'ga so'rovlarda avtomatik yuboradi; shundan keyin Try it out ishlaydi. Bearer token header yuboradigan vositalar uchun zaxira usuldir.")
        .setVersion('0.0.1')
        .addBearerAuth()
        .addCookieAuth('access_token')
        .build();
      const document = SwaggerModule.createDocument(app, config);
      SwaggerModule.setup('docs', app, document, {
        jsonDocumentUrl: 'docs-json',
        swaggerOptions: { persistAuthorization: true },
      });
    }
    app.listen(env.PORT, () =>
      console.log('Server listening on PORT', env.PORT),
    );
  }
}
