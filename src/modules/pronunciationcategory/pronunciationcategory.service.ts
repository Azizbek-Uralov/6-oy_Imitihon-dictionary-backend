import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciationcategory.dto';
import { UpdatePronunciationcategoryDto } from './dto/update-pronunciationcategory.dto';
import { FindPronunciationCategoriesDto } from './dto/find-pronunciationcategories.dto';

@Injectable()
export class PronunciationCategoryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePronunciationCategoryDto) {
    const title = dto.title.trim();

    await this.ensureLanguageExists(dto.languageId);
    await this.assertTitleFree(dto.languageId, title);

    return this.prisma.pronunciationCategory.create({ data: { ...dto, title } });
  }

  findAll(query: FindPronunciationCategoriesDto) {
    return this.prisma.pronunciationCategory.findMany({
      where: { languageId: query.languageId },
      orderBy: [{ languageId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.pronunciationCategory.findUnique({
      where: { id },
      include: { language: { select: { id: true, title: true, shortCode: true } } },
    });
    if (!category) throw new NotFoundException('Pronunciation category topilmadi');
    return category;
  }

  async update(id: number, dto: UpdatePronunciationcategoryDto) {
    const current = await this.findOne(id);

    const languageId = dto.languageId ?? current.languageId;
    const title = dto.title !== undefined ? dto.title.trim() : current.title;

    if (languageId !== current.languageId) {
      await this.ensureLanguageExists(languageId);

      const used = await this.prisma.pronunciation.count({ where: { categoryId: id } });
      if (used > 0) {
        throw new BadRequestException(
          "Talaffuzlar bog'langan kategoriyaning tilini o'zgartirib bo'lmaydi",
        );
      }
    }
    if (languageId !== current.languageId || title !== current.title) {
      await this.assertTitleFree(languageId, title, id);
    }

    return this.prisma.pronunciationCategory.update({
      where: { id },
      data: { ...dto, ...(dto.title !== undefined ? { title } : {}) },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    const used = await this.prisma.pronunciation.count({ where: { categoryId: id } });
    if (used > 0) {
      throw new BadRequestException(
        "Bu kategoriyaga talaffuzlar bog'langan, avval ularni o'chiring",
      );
    }

    await this.prisma.pronunciationCategory.delete({ where: { id } });
    return { message: "Pronunciation category o'chirildi" };
  }


  private async ensureLanguageExists(languageId: number) {
    const language = await this.prisma.language.findUnique({
      where: { id: languageId },
      select: { id: true },
    });
    if (!language) throw new BadRequestException('Til topilmadi');
  }

  private async assertTitleFree(languageId: number, title: string, excludeId?: number) {
    const exists = await this.prisma.pronunciationCategory.findFirst({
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