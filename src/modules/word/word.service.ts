import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client'; // yo'lni moslang
import { PrismaService } from '../../config/prisma/prisma.service';
import { normalize } from '../../common/util/normalize.util';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { FindWordsDto } from './dto/find-words.dto';

const posSelect = { select: { id: true, title: true, shortTitle: true } };

const listInclude = {
  partOfSpeech: posSelect,
  _count: { select: { meanings: true } },
} satisfies Prisma.WordInclude;

const detailInclude = {
  dictionary: {
    select: { id: true, title: true, sourceLanguageId: true, targetLanguageId: true },
  },
  partOfSpeech: posSelect,
  meanings: {
    orderBy: { position: 'asc' },
    include: { examples: { orderBy: { id: 'asc' } } },
  },
  pronunciations: {
    orderBy: { id: 'asc' },
    include: { category: { select: { id: true, title: true } } },
  },
} satisfies Prisma.WordInclude;

@Injectable()
export class WordService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateWordDto) {
    const value = dto.value.trim();
    const normalizedValue = this.toNormalized(value);

    await this.assertRelations(dto.dictionaryId, dto.partOfSpeechId);
    await this.assertFree(dto.dictionaryId, dto.partOfSpeechId, normalizedValue);

    const [word] = await this.prisma.$transaction([
      this.prisma.word.create({
        data: {
          dictionaryId: dto.dictionaryId,
          partOfSpeechId: dto.partOfSpeechId,
          value,
          normalizedValue,
        },
        include: listInclude,
      }),
      this.prisma.dictionary.update({
        where: { id: dto.dictionaryId },
        data: { wordCount: { increment: 1 } },
      }),
    ]);
    return word;
  }

  async findAll(query: FindWordsDto) {
    const { page, limit, search, dictionaryId, partOfSpeechId } = query;

    const term = search ? normalize(search) : '';
    const where: Prisma.WordWhereInput = {
      dictionaryId,
      partOfSpeechId,
      ...(term ? { normalizedValue: { contains: term } } : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.word.findMany({
        where,
        include: listInclude,
        orderBy: [{ normalizedValue: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.word.count({ where }),
    ]);

    return {
      items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: number) {
    const word = await this.prisma.word.findUnique({
      where: { id },
      include: detailInclude,
    });
    if (!word) throw new NotFoundException("So'z topilmadi");
    return word;
  }

  async update(id: number, dto: UpdateWordDto) {
    const current = await this.prisma.word.findUnique({
      where: { id },
      select: {
        dictionaryId: true,
        partOfSpeechId: true,
        value: true,
        normalizedValue: true,
      },
    });
    if (!current) throw new NotFoundException("So'z topilmadi");

    const partOfSpeechId = dto.partOfSpeechId ?? current.partOfSpeechId;
    const value = dto.value !== undefined ? dto.value.trim() : current.value;
    const normalizedValue = this.toNormalized(value);

    const posChanged = partOfSpeechId !== current.partOfSpeechId;
    if (posChanged) {
      await this.assertRelations(current.dictionaryId, partOfSpeechId);
    }
    if (posChanged || normalizedValue !== current.normalizedValue) {
      await this.assertFree(current.dictionaryId, partOfSpeechId, normalizedValue, id);
    }

    return this.prisma.word.update({
      where: { id },
      data: { value, normalizedValue, partOfSpeechId },
      include: listInclude,
    });
  }

  async remove(id: number) {
    const word = await this.prisma.word.findUnique({
      where: { id },
      select: { dictionaryId: true },
    });
    if (!word) throw new NotFoundException("So'z topilmadi");

    // cascade yo'q: pastdan yuqoriga qarab o'chiramiz
    await this.prisma.$transaction([
      this.prisma.example.deleteMany({ where: { meaning: { wordId: id } } }),
      this.prisma.meaning.deleteMany({ where: { wordId: id } }),
      this.prisma.pronunciation.deleteMany({ where: { wordId: id } }),
      this.prisma.word.delete({ where: { id } }),
      this.prisma.dictionary.update({
        where: { id: word.dictionaryId },
        data: { wordCount: { decrement: 1 } },
      }),
    ]);

    return { message: "So'z o'chirildi" };
  }


  private toNormalized(value: string) {
    const normalized = normalize(value);
    if (!normalized) throw new BadRequestException("So'z bo'sh bo'lishi mumkin emas");
    return normalized;
  }

  private async assertRelations(dictionaryId: number, partOfSpeechId: number) {
    const [dictionary, partOfSpeech] = await Promise.all([
      this.prisma.dictionary.findUnique({
        where: { id: dictionaryId },
        select: { sourceLanguageId: true },
      }),
      this.prisma.partOfSpeech.findUnique({
        where: { id: partOfSpeechId },
        select: { languageId: true },
      }),
    ]);

    if (!dictionary) throw new BadRequestException("Lug'at topilmadi");
    if (!partOfSpeech) throw new BadRequestException("So'z turkumi topilmadi");

    if (partOfSpeech.languageId !== dictionary.sourceLanguageId) {
      throw new BadRequestException(
        "So'z turkumi tili lug'atning manba tiliga mos kelmaydi",
      );
    }
  }

  private async assertFree(
    dictionaryId: number,
    partOfSpeechId: number,
    normalizedValue: string,
    excludeId?: number,
  ) {
    const exists = await this.prisma.word.findFirst({
      where: {
        dictionaryId,
        partOfSpeechId,
        normalizedValue,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException("Bu lug'atda shu turkumda bunday so'z allaqachon mavjud");
    }
  }
}