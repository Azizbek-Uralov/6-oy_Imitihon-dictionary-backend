import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../config/prisma/prisma.service';
import { PerimissionCacheService } from '../permission-cache.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: PerimissionCacheService,
  ) {}

  async create(dto: CreatePermissionDto) {
    await this.assertUnique(dto.resource, dto.action);
    return this.prisma.permission.create({ data: dto });
  }

  async findAll() {
    return this.prisma.permission.findMany({
      orderBy: [{ resource: 'asc' }, { action: 'asc' }],
    });
  }

  async findOne(id: number) {
    const data = await this.prisma.permission.findUnique({ where: { id } });
    if (!data) throw new NotFoundException('Permission Topilmadi');
    return data;
  }

  async update(id: number, dto: UpdatePermissionDto) {
    const current = await this.findOne(id);
    const resource = dto.resource ?? current.resource;
    const action = dto.action ?? current.action;

    await this.assertUnique(resource, action);
    const data = await this.prisma.permission.update({
      where: { id },
      data: dto,
    });

    await this.cache.invalidateByPermission(id);
    return data;
  }

  async remove(id: number) {
    await this.findOne(id);

    const [usedByRole, usedByUser] = await Promise.all([
      this.prisma.rolePermission.count({ where: { permissionId: id } }),
      this.prisma.userPermission.count({ where: { permissionId: id } }),
    ]);
    if (usedByRole > 0 || usedByUser > 0) {
      throw new BadRequestException(
        'Permission ishlatilmoqda, avval uni olib tashlang',
      );
    }

    return this.prisma.permission.delete({ where: { id } });
  }

  private async assertUnique(
    resource: string,
    action: string,
    excludeId?: number,
  ) {
    const exists = await this.prisma.permission.findFirst({
      where: {
        resource: { equals: resource, mode: 'insensitive' },
        action: { equals: action, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        'Bunday resource va action allaqachon mavjud',
      );
    }
  }
}
