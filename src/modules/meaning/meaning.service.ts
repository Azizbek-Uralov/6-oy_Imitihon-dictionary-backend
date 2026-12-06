import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { normalize } from '../../common/util/normalize.util';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { FindMeaningsDto } from './dto/find-meanings.dto';

const include = { _count: { select: { examples: true } } };

@Injectable()
export class MeaningService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMeaningDto) {
    await this.ensureWordExists(dto.wordId);

    const value = dto.value.trim();

    return this.prisma.meaning.create({
      data: {
        wordId: dto.wordId,
        shortValue: this.clean(dto.shortValue),
        value,
        normalizedValue: this.toNormalized(value),
        notes: this.clean(dto.notes),
        cefrLevel: dto.cefrLevel,
        position: dto.position ?? (await this.nextPosition(dto.wordId)),
      },
      include,
    });
  }

  findAll(query: FindMeaningsDto) {
    const term = query.search ? normalize(query.search) : '';

    return this.prisma.meaning.findMany({
      where: {
        wordId: query.wordId,
        cefrLevel: query.cefrLevel,
        ...(term ? { normalizedValue: { contains: term } } : {}),
      },
      include,
      orderBy: [{ wordId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const meaning = await this.prisma.meaning.findUnique({
      where: { id },
      include: {
        word: { select: { id: true, value: true, dictionaryId: true } },
        examples: { orderBy: { id: 'asc' } },
      },
    });
    if (!meaning) throw new NotFoundException("Ma'no topilmadi");
    return meaning;
  }

  async update(id: number, dto: UpdateMeaningDto) {
    await this.ensureExists(id);

    const { value, shortValue, notes, ...rest } = dto;

    return this.prisma.meaning.update({
      where: { id },
      data: {
        ...rest,
        shortValue: this.clean(shortValue),
        notes: this.clean(notes),
        ...(value !== undefined
          ? { value: value.trim(), normalizedValue: this.toNormalized(value) }
          : {}),
      },
      include,
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    await this.prisma.$transaction([
      this.prisma.example.deleteMany({ where: { meaningId: id } }),
      this.prisma.meaning.delete({ where: { id } }),
    ]);

    return { message: "Ma'no o'chirildi" };
  }


  private toNormalized(value: string) {
    const normalized = normalize(value);
    if (!normalized) throw new BadRequestException("Ma'no bo'sh bo'lishi mumkin emas");
    return normalized;
  }

  private clean(value?: string | null) {
    if (typeof value !== 'string') return value;
    return value.trim() || null;
  }

  private async nextPosition(wordId: number) {
    const { _max } = await this.prisma.meaning.aggregate({
      where: { wordId },
      _max: { position: true },
    });
    return (_max.position ?? 0) + 1;
  }

  private async ensureWordExists(wordId: number) {
    const word = await this.prisma.word.findUnique({
      where: { id: wordId },
      select: { id: true },
    });
    if (!word) throw new BadRequestException("So'z topilmadi");
  }

  private async ensureExists(id: number) {
    const meaning = await this.prisma.meaning.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!meaning) throw new NotFoundException("Ma'no topilmadi");
  }
}