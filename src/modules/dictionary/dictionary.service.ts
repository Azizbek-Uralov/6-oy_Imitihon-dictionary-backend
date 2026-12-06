import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { PrismaService } from '../../config/prisma/prisma.service';
import { title } from 'process';
import { FindDictionariesDto } from './dto/find-dictionaries.dto';

const languageSelect = { select: { id: true, title: true, shortCode: true } };
const include = {
  sourceLanguage: languageSelect,
  targetLanguage: languageSelect,
};

@Injectable()
export class DictionaryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateDictionaryDto) {
    const title = dto.title.trim();

    await this.assertLanguages(dto.sourceLanguageId, dto.targetLanguageId);
    await this.assertUnique(title, dto.sourceLanguageId, dto.targetLanguageId);

    return this.prisma.dictionary.create({
      data: {
        title,
        description: dto.description,
        sourceLanguageId: dto.sourceLanguageId,
        targetLanguageId: dto.targetLanguageId,
        isActive: dto.isActive,
      },
      include,
    });
  }

  async findAll(query: FindDictionariesDto) {
    return this.prisma.dictionary.findMany({
      where: {
        sourceLanguageId: query.sourceLanguageId,
        targetLanguageId: query.targetLanguageId,
        isActive: query.isActive,
        ...(query.search
          ? { title: { contains: query.search, mode: 'insensitive' } }
          : {}),
      },
      include,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const dictionary = await this.prisma.dictionary.findUnique({
      where: { id },
      include,
    });
    if (!dictionary) throw new NotFoundException(`Lug'at topilmadi`);
    return dictionary;
  }

  async update(id: number, dto: UpdateDictionaryDto) {
    const current = await this.findOne(id);

    const title = dto.title !== undefined ? dto.title.trim() : current.title;
    const sourceLanguageId = dto.sourceLanguageId ?? current.targetLanguageId;
    const targetLanguageId = dto.targetLanguageId ?? current.targetLanguageId;

    const languagesChanged =
      sourceLanguageId !== current.sourceLanguageId ||
      targetLanguageId !== current.targetLanguageId;

    if (languagesChanged) {
      await this.assertLanguages(sourceLanguageId, targetLanguageId);

      const words = await this.prisma.word.count({
        where: { dictionaryId: id },
      });
      if (words > 0) {
        throw new BadRequestException(
          "So'zlari bor lug'atning tillarini o'zgartirish bo'lmaydi",
        );
      }
    }

    if (languagesChanged || title !== current.title) {
      await this.assertUnique(title, sourceLanguageId, targetLanguageId, id);
    }

    return this.prisma.dictionary.update({
      where: { id },
      data: {
        title: dto.title !== undefined ? title : undefined,
        description: dto.description,
        sourceLanguageId: dto.sourceLanguageId,
        targetLanguageId: dto.targetLanguageId,
        isActive: dto.isActive,
      },
      include,
    });
  }

  async remove(id: number, force = false) {
    await this.ensureExists(id);

    const words = await this.prisma.word.count({ where: { dictionaryId: id } });
    if (words > 0 && !force) {
      throw new BadRequestException(
        `Lug'atda ${words} ta so'z bor. Baribir o'chirish uchun ?force=true yuboring`,
      );
    }

    await this.prisma.$transaction([
      this.prisma.example.deleteMany({
        where: { meaning: { word: { dictionaryId: id } } },
      }),
      this.prisma.meaning.deleteMany({ where: { word: { dictionaryId: id } } }),
      this.prisma.pronunciation.deleteMany({
        where: { word: { dictionaryId: id } },
      }),
      this.prisma.word.deleteMany({ where: { dictionaryId: id } }),
      this.prisma.dictionary.delete({ where: { id } }),
    ]);

    return { message: "Lug'at o'chirildi." };
  }

  async recount(id: number) {
    await this.ensureExists(id);

    const wordCount = await this.prisma.word.count({
      where: { dictionaryId: id },
    });
    return this.prisma.dictionary.update({
      where: { id },
      data: { wordCount },
      include,
    });
  }

  private async ensureExists(id: number) {
    const dictionary = await this.prisma.dictionary.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!dictionary) throw new NotFoundException("Lug'at topilmadi");
  }

  private async assertLanguages(
    sourceLanguageId: number,
    targetLanguageId: number,
  ) {
    if (sourceLanguageId === targetLanguageId) {
      throw new BadRequestException(
        "Manba va maqsad til bir xil bo'lishi mumkin emas",
      );
    }

    const found = await this.prisma.language.count({
      where: { id: { in: [sourceLanguageId, targetLanguageId] } },
    });
    if (found !== 2) {
      throw new BadRequestException('Manba yoki maqsad til topilmadi');
    }
  }

  // schema'da unique yo'q, shuning uchun bir xil nom + til juftligini shu yerda tekshiramiz
  private async assertUnique(
    title: string,
    sourceLanguageId: number,
    targetLanguageId: number,
    excludeId?: number,
  ) {
    const exists = await this.prisma.dictionary.findFirst({
      where: {
        title: { equals: title, mode: 'insensitive' },
        sourceLanguageId,
        targetLanguageId,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        "Bunday nomli va tilli lug'at allaqachon mavjud",
      );
    }
  }
}
