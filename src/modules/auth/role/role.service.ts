import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../config/prisma/prisma.service';
import { PerimissionCacheService } from '../permission-cache.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { SetRolePermissionsDto } from './dto/set-role-permissions.dto';

@Injectable()
export class RoleService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: PerimissionCacheService,
  ) {}

  async create(dto: CreateRoleDto) {
    await this.assertUniqueTitle(dto.title);
    return this.prisma.role.create({ data: dto });
  }

  findAll() {
    return this.prisma.role.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: { permissions: { include: { permission: true } } },
    });
    if (!role) throw new NotFoundException('Role topilmadi');

    const { permissions, ...rest } = role;
    return { ...rest, permissions: permissions.map((rp) => rp.permission) };
  }

  async update(id: number, dto: UpdateRoleDto) {
    await this.ensureExists(id);
    if (dto.title) await this.assertUniqueTitle(dto.title, id);
    return this.prisma.role.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    const usedBy = await this.prisma.userRole.count({ where: { roleId: id } });
    if (usedBy > 0) {
      throw new BadRequestException('Role foydalanuvchilarga biriktirilgan');
    }

    // ustozdagi onDelete: CASCADE o'rniga qo'lda: avval bog'lovchi yozuvlar
    await this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { roleId: id } }),
      this.prisma.role.delete({ where: { id } }),
    ]);
  }

  // rolning ruxsatlarini to'liq almashtiradi (yuborilgan ro'yxat yakuniy holat bo'ladi)
  async setPermissions(id: number, dto: SetRolePermissionsDto) {
    await this.ensureExists(id);

    const found = await this.prisma.permission.count({
      where: { id: { in: dto.permissionIds } },
    });
    if (found !== dto.permissionIds.length) {
      throw new BadRequestException("Ba'zi permission id lar topilmadi");
    }

    await this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { roleId: id } }),
      this.prisma.rolePermission.createMany({
        data: dto.permissionIds.map((permissionId) => ({
          roleId: id,
          permissionId,
        })),
      }),
    ]);

    await this.cache.invalidateByRole(id);
    return this.findOne(id);
  }

  private async ensureExists(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!role) throw new NotFoundException('Role topilmadi');
  }

  private async assertUniqueTitle(title: string, excludeId?: number) {
    const exists = await this.prisma.role.findFirst({
      where: {
        title: { equals: title, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists)
      throw new ConflictException('Bunday nomli role allaqachon mavjud');
  }
}
