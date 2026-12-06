import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreatePropertycategoryDto } from './dto/create-propertycategory.dto';
import { UpdatePropertycategoryDto } from './dto/update-propertycategory.dto';
import { FindPropertyCategoriesDto } from './dto/find-category-properties.dto';

const listInclude = { _count: { select: { properties: true } } };

@Injectable()
export class PropertycategoryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePropertycategoryDto) {
    const title = dto.title.trim();

    await this.ensureLanguageExists(dto.languageId);
    await this.assertTitleFree(dto.languageId, title);

    return this.prisma.propertyCategory.create({
      data: { ...dto, title },
      include: listInclude,
    });
  }

  findAll(query: FindPropertyCategoriesDto) {
    return this.prisma.propertyCategory.findMany({
      where: { languageId: query.languageId },
      include: listInclude,
      orderBy: [{ languageId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.propertyCategory.findUnique({
      where: { id },
      include: {
        language: { select: { id: true, title: true, shortCode: true } },
        properties: { orderBy: [{ position: 'asc' }, { id: 'asc' }] },
        partOfSpeechLinks: {
          select: {
            partOfSpeech: { select: { id: true, title: true, shortTitle: true } },
          },
        },
      },
    });
    if (!category) throw new NotFoundException('Property category topilmadi');

    const { partOfSpeechLinks, ...rest } = category;
    return { ...rest, partsOfSpeech: partOfSpeechLinks.map((l) => l.partOfSpeech) };
  }

  async update(id: number, dto: UpdatePropertycategoryDto) {
    const current = await this.prisma.propertyCategory.findUnique({
      where: { id },
      select: { languageId: true, title: true },
    });
    if (!current) throw new NotFoundException('Property category topilmadi');

    const languageId = dto.languageId ?? current.languageId;
    const title = dto.title !== undefined ? dto.title.trim() : current.title;

    const languageChanged = languageId !== current.languageId;
    if (languageChanged) {
      await this.ensureLanguageExists(languageId);

      const links = await this.prisma.posPropertyCategory.count({
        where: { propertyCategoryId: id },
      });
      if (links > 0) {
        throw new BadRequestException(
          "So'z turkumlariga biriktirilgan kategoriyaning tilini o'zgartirib bo'lmaydi",
        );
      }
    }
    if (languageChanged || title !== current.title) {
      await this.assertTitleFree(languageId, title, id);
    }

    return this.prisma.propertyCategory.update({
      where: { id },
      data: { ...dto, ...(dto.title !== undefined ? { title } : {}) },
      include: listInclude,
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    const properties = await this.prisma.property.count({ where: { categoryId: id } });
    if (properties > 0) {
      throw new BadRequestException(
        `Kategoriyada ${properties} ta property bor, avval ularni o'chiring`,
      );
    }

    await this.prisma.$transaction([
      this.prisma.posPropertyCategory.deleteMany({ where: { propertyCategoryId: id } }),
      this.prisma.propertyCategory.delete({ where: { id } }),
    ]);

    return { message: "Property category o'chirildi" };
  }


  private async ensureExists(id: number) {
    const category = await this.prisma.propertyCategory.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!category) throw new NotFoundException('Property category topilmadi');
  }

  private async ensureLanguageExists(languageId: number) {
    const language = await this.prisma.language.findUnique({
      where: { id: languageId },
      select: { id: true },
    });
    if (!language) throw new BadRequestException('Til topilmadi');
  }

  private async assertTitleFree(languageId: number, title: string, excludeId?: number) {
    const exists = await this.prisma.propertyCategory.findFirst({
      where: {
        languageId,
        title: { equals: title, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException('Bu tilda bunday nomli kategoriya allaqachon mavjud');
    }
  }
}