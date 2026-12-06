import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PrismaService } from './config/prisma/prisma.service';
import { Crypt } from './infrastructure/Crypt';

const RESOURCES = [
  'user', 'role', 'permission', 'language', 'part-of-speech',
  'property-category', 'property', 'dictionary', 'word',
  'meaning', 'example', 'pronunciation-category', 'pronunciation',
];
const ACTIONS = ['create', 'get-all', 'get-one', 'update', 'delete'];
const EXTRA = ['role:assign-permissions', 'user:assign-roles'];

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const prisma = app.get(PrismaService);

  const names = [
    ...RESOURCES.flatMap((r) => ACTIONS.map((a) => `${r}:${a}`)),
    ...EXTRA,
  ];

  for (const name of names) {
    const [resource, action] = name.split(':');
    const exists = await prisma.permission.findFirst({ where: { resource, action } });
    if (!exists) await prisma.permission.create({ data: { resource, action } });
  }

  const role =
    (await prisma.role.findUnique({ where: { title: 'admin' } })) ??
    (await prisma.role.create({ data: { title: 'admin' } }));

  const all = await prisma.permission.findMany({ select: { id: true } });
  await prisma.rolePermission.deleteMany({ where: { roleId: role.id } });
  await prisma.rolePermission.createMany({
    data: all.map((p) => ({ roleId: role.id, permissionId: p.id })),
  });

  const username = 'admin';
  let user = await prisma.user.findUnique({ where: { username } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        username,
        firstName: 'Admin',
        lastName: 'Admin',
        profileImage: '',
        gender: 'male',
        birthDate: new Date('2000-01-01'),
        phoneNumber: '+998000000000',
        password: await Crypt.hash('admin123')
      },
    });
  }
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: user.id, roleId: role.id } },
    update: {},
    create: { userId: user.id, roleId: role.id },
  });

  await app.close();
}

seed();