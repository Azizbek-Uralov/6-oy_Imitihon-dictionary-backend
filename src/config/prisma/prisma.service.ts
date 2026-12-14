import {
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '..';
import { Crypt } from '../../infrastructure/Crypt';

const RESOURCES = [
  'user',
  'role',
  'permission',
  'language',
  'part-of-speech',
  'property-category',
  'property',
  'dictionary',
  'word',
  'meaning',
  'example',
  'pronunciation-category',
  'pronunciation',
];

const ACTIONS = ['create', 'get-all', 'get-one', 'update', 'delete'];

const ALL_PERMISSIONS = [
  ...RESOURCES.flatMap((resource) =>
    ACTIONS.map((action) => ({
      resource,
      action,
    })),
  ),
  { resource: 'role', action: 'assign-permissions' },
  { resource: 'user', action: 'assign-roles' },
];

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const adapter = new PrismaPg({
      connectionString: env.DB_URL,
    });

    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('DATABASE CONNECTED');

    await this.ensureSuperadmin();
  }

  private async ensureSuperadmin() {
    const username = env.ADMIN.SUPERADMIN_USERNAME;
    const password = env.ADMIN.SUPERADMIN_PASSWORD;

    if (!username || !password) {
      throw new Error('Superadmin username yoki password env da mavjud emas.');
    }

    const existingSuperadmin = await this.user.findUnique({
      where: { username },
    });

    // Superadmin mavjud bo'lsa, unga tegmaymiz.
    if (existingSuperadmin) {
      console.log('SUPERADMIN ALREADY EXISTS');
      return;
    }

    await this.$transaction(async (tx) => {
      await tx.permission.createMany({
        data: ALL_PERMISSIONS,
        skipDuplicates: true,
      });

      const permissions = await tx.permission.findMany({
        select: { id: true },
      });

      const adminRole = await tx.role.upsert({
        where: { title: 'admin' },
        update: {},
        create: {
          title: 'admin',
          description: 'Superadmin role - all permissions',
        },
      });

      await tx.rolePermission.createMany({
        data: permissions.map((permission) => ({
          roleId: adminRole.id,
          permissionId: permission.id,
        })),
        skipDuplicates: true,
      });

      const hashedPassword = await Crypt.hash(password);

      const superadmin = await tx.user.create({
        data: {
          username,
          firstName: 'Super',
          lastName: 'Admin',
          profileImage: '',
          gender: 'male',
          birthDate: new Date('2009-07-01'),
          phoneNumber: '+998917328078',
          password: hashedPassword,
        },
      });

      await tx.userRole.create({
        data: {
          userId: superadmin.id,
          roleId: adminRole.id,
        },
      });
    });

    console.log('SUPERADMIN CREATED WITH ALL PERMISSIONS');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('DATABASE DISCONNECTED');
  }
}
