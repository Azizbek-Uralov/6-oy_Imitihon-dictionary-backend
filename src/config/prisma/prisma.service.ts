import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '..';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleDestroy, OnModuleInit
{
  constructor() {
    const adapter = new PrismaPg({ connectionString: env.DB_URL });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('DATABASE CONNECTED');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('DATABASE DISCONNECT');
  }
}
