import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { FindPronunciationsDto } from './dto/find-pronunciations.dto';

const include = { category: { select: { id: true, title: true } } };

@Injectable()
export class PronunciationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePronunciationDto) {
    const value = dto.value.trim();

    await this.assertCategoryMatchesWord(dto.wordId, dto.categoryId);
    await this.assertFree(dto.wordId, dto.categoryId, value);

    return this.prisma.pronunciation.create({
      data: {
        wordId: dto.wordId,
        categoryId: dto.categoryId,
        value,
        audio: this.clean(dto.audio),
      },
      include,
    });
  }

  findAll(query: FindPronunciationsDto) {
    return this.prisma.pronunciation.findMany({
      where: { wordId: query.wordId, categoryId: query.categoryId },
      include,
      orderBy: [{ wordId: 'asc' }, { categoryId: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const pronunciation = await this.prisma.pronunciation.findUnique({
      where: { id },
      include: {
        ...include,
        word: { select: { id: true, value: true, dictionaryId: true } },
      },
    });
    if (!pronunciation) throw new NotFoundException('Talaffuz topilmadi');
    return pronunciation;
  }

  async update(id: number, dto: UpdatePronunciationDto) {
    const current = await this.prisma.pronunciation.findUnique({
      where: { id },
      select: { wordId: true, categoryId: true, value: true },
    });
    if (!current) throw new NotFoundException('Talaffuz topilmadi');

    const categoryId = dto.categoryId ?? current.categoryId;
    const value = dto.value !== undefined ? dto.value.trim() : current.value;

    const categoryChanged = categoryId !== current.categoryId;
    if (categoryChanged) {
      await this.assertCategoryMatchesWord(current.wordId, categoryId);
    }
    if (categoryChanged || value !== current.value) {
      await this.assertFree(current.wordId, categoryId, value, id);
    }

    return this.prisma.pronunciation.update({
      where: { id },
      data: {
        categoryId: dto.categoryId,
        value: dto.value !== undefined ? value : undefined,
        audio: this.clean(dto.audio),
      },
      include,
    });
  }

  async remove(id: number) {
    const pronunciation = await this.prisma.pronunciation.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!pronunciation) throw new NotFoundException('Talaffuz topilmadi');

    await this.prisma.pronunciation.delete({ where: { id } });
    return { message: "Talaffuz o'chirildi" };
  }


  private clean(value?: string | null) {
    if (typeof value !== 'string') return value;
    return value.trim() || null;
  }

  private async assertCategoryMatchesWord(wordId: number, categoryId: number) {
    const [word, category] = await Promise.all([
      this.prisma.word.findUnique({
        where: { id: wordId },
        select: { dictionary: { select: { sourceLanguageId: true } } },
      }),
      this.prisma.pronunciationCategory.findUnique({
        where: { id: categoryId },
        select: { languageId: true },
      }),
    ]);

    if (!word) throw new BadRequestException("So'z topilmadi");
    if (!category) throw new BadRequestException('Pronunciation category topilmadi');

    if (category.languageId !== word.dictionary.sourceLanguageId) {
      throw new BadRequestException(
        "Kategoriya tili so'zning tiliga (lug'atning manba tiliga) mos kelmaydi",
      );
    }
  }

  private async assertFree(
    wordId: number,
    categoryId: number,
    value: string,
    excludeId?: number,
  ) {
    const exists = await this.prisma.pronunciation.findFirst({
      where: {
        wordId,
        categoryId,
        value: { equals: value, mode: 'insensitive' },
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException("Bu so'z va kategoriya uchun bunday talaffuz allaqachon mavjud");
    }
  }
}