import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'
import { PrismaModule } from './config/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { LanguageModule } from './modules/language/language.module';
import { PartofspeachModule } from './modules/partofspeach/partofspeach.module';
import { PropertycategoryModule } from './modules/propertycategory/propertycategory.module';
import { JwtModule } from '@nestjs/jwt';
import { env } from './config';
import { CacheModule } from '@nestjs/cache-manager';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationGuard } from './common/guard/authentication.guard';
import { AuthorizationGuard } from './common/guard/authorization.guard';
import { AuthModule } from './modules/auth/auth.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PronunciationcategoryModule } from './modules/pronunciationcategory/pronunciationcategory.module';
import { DictionaryModule } from './modules/dictionary/dictionary.module';
import { WordModule } from './modules/word/word.module';
import { MeaningModule } from './modules/meaning/meaning.module';
import { ExampleModule } from './modules/example/example.module';
import { PronunciationModule } from './modules/pronunciation/pronunciation.module';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: env.JWT_SECRET,
      signOptions: {expiresIn: env.JWT_EXPIRES_IN as any}
    }),
    CacheModule.register({isGlobal: true, ttl: 1000 * 60 * 30}),
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true
    }),
    AuthModule,
    PrismaModule,
    UsersModule,
    LanguageModule,
    PartofspeachModule,
    PropertycategoryModule,
    PropertiesModule,
    PronunciationcategoryModule,
    DictionaryModule,
    WordModule,
    MeaningModule,
    ExampleModule,
    PronunciationModule
  ],
  providers: [
    {provide: APP_GUARD, useClass: AuthenticationGuard},
    {provide: APP_GUARD, useClass: AuthorizationGuard}

  ]
})
export class AppModule {}
