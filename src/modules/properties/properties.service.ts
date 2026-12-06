import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { FindPropertiesDto } from './dto/find-properties.dto';

@Injectable()
export class PropertiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePropertyDto) {
    const value = dto.value.trim();

    await this.ensureCategoryExists(dto.categoryId);
    await this.assertValueFree(dto.categoryId, value);

    return this.prisma.property.create({ data: { ...dto, value } });
  }

  findAll(query: FindPropertiesDto) {
    return this.prisma.property.findMany({
      where: {
        categoryId: query.categoryId,
        ...(query.languageId
          ? { category: { languageId: query.languageId } }
          : {}),
      },
      orderBy: [{ categoryId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const property = await this.prisma.property.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, title: true, languageId: true } },
      },
    });
    if (!property) throw new NotFoundException('Property topilmadi');
    return property;
  }

  async update(id: number, dto: UpdatePropertyDto) {
    const current = await this.findOne(id);

    const categoryId = dto.categoryId ?? current.categoryId;
    const value = dto.value !== undefined ? dto.value.trim() : current.value;

    if (dto.categoryId !== undefined) {
      await this.ensureCategoryExists(dto.categoryId);
    }
    if (categoryId !== current.categoryId || value !== current.value) {
      await this.assertValueFree(categoryId, value, id);
    }

    return this.prisma.property.update({
      where: { id },
      data: { ...dto, ...(dto.value !== undefined ? { value } : {}) },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.property.delete({ where: { id } });
    return { message: "Property o'chirildi" };
  }


  private async ensureCategoryExists(categoryId: number) {
    const category = await this.prisma.propertyCategory.findUnique({
      where: { id: categoryId },
      select: { id: true },
    });
    if (!category) throw new BadRequestException('Property category topilmadi');
  }

  // schema'da (categoryId, value) unique emas, shuning uchun takrorni shu yerda tekshiramiz
  private async assertValueFree(categoryId: number, value: string, excludeId?: number) {
    const exists = await this.prisma.property.findFirst({
      where: {
        categoryId,
        value: { equals: value, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException('Bu kategoriyada bunday property allaqachon mavjud');
    }
  }
}