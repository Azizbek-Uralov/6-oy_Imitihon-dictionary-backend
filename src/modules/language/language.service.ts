import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreateLanguageDto } from './dto/create-language';
import { Prisma } from '../../../generated/prisma/browser';
import { UpdateLanguageDto } from './dto/update-language';

@Injectable()
export class LanguageService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLanguageDto) {
    const data = this.normalize(dto);
    await this.assertUnique(data);
    return this.prisma.language.create({
      data: {
        title: data.title,
        nativeTitle: data.nativeTitle,
        shortCode: data.shortCode,
        isRtl: data.isRtl,
      },
    });
  }

  async findAll() {
    return this.prisma.language.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const language = await this.prisma.language.findUnique({ where: { id } });
    if (!language) throw new NotFoundException('Til topilmadi');
    return language;
  }

  async update(id: number, dto: UpdateLanguageDto) {
    await this.ensureExists(id);

    const data = this.normalize(dto);
    await this.assertUnique(data, id);

    return this.prisma.language.update({ where: { id }, data });
  }

  async remove(id: number) {
    const language = await this.prisma.language.findUnique({
      where: { id },
      select: {
        id: true,
        _count: {
          select: {
            partsOfSpeech: true,
            propertyCategories: true,
            pronunciationCategories: true,
            sourceDictionaries: true,
            targetDictionaries: true,
          },
        },
      },
    });
    if (!language) throw new NotFoundException('Til topilmaidi');

    const used = Object.values(language._count).some((count) => count > 0);
    if (used)
      throw new BadRequestException(
        "Bu til ishlatilmoqda (so'z turlar, kategoriyalar yoki lug'atlar bog'langan), avval ularni o'chiring",
      );

    await this.prisma.language.delete({ where: { id } });
    return { mesage: "Til o'chirildi" };
  }

  private normalize<
    T extends { title?: string; nativeTitle?: string; shortCode?: string },
  >(dto: T): T {
    return {
      ...dto,
      ...(dto.title !== undefined ? { title: dto.title.trim() } : {}),
      ...(dto.nativeTitle !== undefined
        ? { nativeTitle: dto.nativeTitle.trim() }
        : {}),
      ...(dto.shortCode !== undefined
        ? { shortCode: dto.shortCode.trim().toLowerCase() }
        : {}),
    };
  }

  private async ensureExists(id: number) {
    const language = await this.prisma.language.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!language) throw new NotFoundException('Til topilmadi');
  }

  private async assertUnique(
    data: { title?: string; nativeTitle?: string; shortCode?: string },
    excludeId?: number,
  ) {
    const conditions: Prisma.LanguageWhereInput[] = [];
    if (data.title) {
      conditions.push({ title: { equals: data.title, mode: 'insensitive' } });
    }
    if (data.nativeTitle) {
      conditions.push({
        nativeTitle: { equals: data.nativeTitle, mode: 'insensitive' },
      });
    }
    if (data.shortCode) {
      conditions.push({
        shortCode: { equals: data.shortCode, mode: 'insensitive' },
      });
    }
    if (conditions.length === 0) return;

    const exists = await this.prisma.language.findFirst({
      where: {
        OR: conditions,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { title: true, nativeTitle: true, shortCode: true },
    });
    if (!exists) return;

    const same = (a?: string, b?: string) =>
      !!a && a.toLowerCase() === b?.toLowerCase();

    if (same(data.title, exists.title))
      throw new ConflictException('Language already exists');
    if (same(data.nativeTitle, exists.nativeTitle))
      throw new ConflictException('This language already exists');
    throw new ConflictException('Language code already exists');
  }
}
