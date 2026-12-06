import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client'; // yo'lni moslang
import { PrismaService } from '../../config/prisma/prisma.service';
import { Crypt } from '../../infrastructure/Crypt';
import { PerimissionCacheService } from '../auth/permission-cache.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FindUsersDto } from './dto/find-users.dto';
import { AssignRolesDto } from './dto/assign-roles.dto';

const userSelect = {
  id: true,
  username: true,
  firstName: true,
  lastName: true,
  profileImage: true,
  gender: true,
  birthDate: true,
  phoneNumber: true,
  roles: { select: { role: { select: { id: true, title: true } } } },
} satisfies Prisma.UserSelect;

type UserRow = Prisma.UserGetPayload<{ select: typeof userSelect }>;

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly permissionCache: PerimissionCacheService,
  ) {}

  async create(dto: CreateUserDto) {
    await this.assertUsernameFree(dto.username);

    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        firstName: dto.first_name,
        lastName: dto.lastName,
        phoneNumber: dto.phoneNumber,
        gender: dto.gender,
        birthDate: new Date(dto.birthDate),
        profileImage: dto.profileImage ?? '',
        password: await Crypt.hash(dto.password),
      },
      select: userSelect,
    });
    return this.format(user);
  }

  async findAll(query: FindUsersDto) {
    const { page, limit, search, roleId } = query;

    const where: Prisma.UserWhereInput = {
      ...(search
        ? {
            OR: [
              { username: { contains: search, mode: 'insensitive' } },
              { firstName: { contains: search, mode: 'insensitive' } },
              { lastName: { contains: search, mode: 'insensitive' } },
              { phoneNumber: { contains: search } },
            ],
          }
        : {}),
      ...(roleId ? { roles: { some: { roleId } } } : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        select: userSelect,
        orderBy: { id: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items: items.map((u) => this.format(u)),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: userSelect,
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return this.format(user);
  }

  async update(id: number, dto: UpdateUserDto) {
    await this.ensureExists(id);
    if (dto.username) await this.assertUsernameFree(dto.username, id);

    const { password, birthDate, ...rest } = dto;

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        ...rest,
        ...(birthDate ? { birthDate: new Date(birthDate) } : {}),
        ...(password ? { password: await Crypt.hash(password) } : {}),
      },
      select: userSelect,
    });
    return this.format(user);
  }

  async remove(id: number, currentUserId: number) {
    if (id === currentUserId) {
      throw new BadRequestException("O'zingizni o'chira olmaysiz");
    }
    await this.ensureExists(id);

    // bog'lovchi yozuvlar avval, keyin foydalanuvchi
    await this.prisma.$transaction([
      this.prisma.userRole.deleteMany({ where: { userId: id } }),
      this.prisma.userPermission.deleteMany({ where: { userId: id } }),
      this.prisma.user.delete({ where: { id } }),
    ]);

    await this.permissionCache.invalidate(id);
    return { message: "Foydalanuvchi o'chirildi" };
  }

  async assignRoles(id: number, dto: AssignRolesDto) {
    await this.ensureExists(id);

    const found = await this.prisma.role.count({
      where: { id: { in: dto.roleIds } },
    });
    if (found !== dto.roleIds.length) {
      throw new BadRequestException("Ba'zi role id lar topilmadi");
    }

    await this.prisma.$transaction([
      this.prisma.userRole.deleteMany({ where: { userId: id } }),
      this.prisma.userRole.createMany({
        data: dto.roleIds.map((roleId) => ({ userId: id, roleId })),
      }),
    ]);

    await this.permissionCache.invalidate(id);
    return this.findOne(id);
  }


  private format(user: UserRow) {
    const { roles, ...rest } = user;
    return { ...rest, roles: roles.map((ur) => ur.role) };
  }

  private async ensureExists(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
  }

  private async assertUsernameFree(username: string, excludeId?: number) {
    const exists = await this.prisma.user.findFirst({
      where: {
        username: { equals: username, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) throw new ConflictException('Bu username band');
  }
}
