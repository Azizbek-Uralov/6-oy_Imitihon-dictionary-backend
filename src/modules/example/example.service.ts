import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/prisma/prisma.service';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { FindExamplesDto } from './dto/find-examples.dto';

@Injectable()
export class ExampleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateExampleDto) {
    await this.ensureMeaningExists(dto.meaningId);

    return this.prisma.example.create({
      data: {
        meaningId: dto.meaningId,
        value: dto.value.trim(),
        usage: dto.usage.trim(),
      },
    });
  }

  findAll(query: FindExamplesDto) {
    return this.prisma.example.findMany({
      where: {
        meaningId: query.meaningId,
        ...(query.wordId ? { meaning: { wordId: query.wordId } } : {}),
      },
      orderBy: [{ meaningId: 'asc' }, { id: 'asc' }],
    });
  }

  async findOne(id: number) {
    const example = await this.prisma.example.findUnique({
      where: { id },
      include: {
        meaning: { select: { id: true, wordId: true, shortValue: true } },
      },
    });
    if (!example) throw new NotFoundException('Misol topilmadi');
    return example;
  }

  async update(id: number, dto: UpdateExampleDto) {
    await this.ensureExists(id);

    return this.prisma.example.update({
      where: { id },
      data: {
        ...(dto.value !== undefined ? { value: dto.value.trim() } : {}),
        ...(dto.usage !== undefined ? { usage: dto.usage.trim() } : {}),
      },
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);
    await this.prisma.example.delete({ where: { id } });
    return { message: "Misol o'chirildi" };
  }


  private async ensureMeaningExists(meaningId: number) {
    const meaning = await this.prisma.meaning.findUnique({
      where: { id: meaningId },
      select: { id: true },
    });
    if (!meaning) throw new BadRequestException("Ma'no topilmadi");
  }

  private async ensureExists(id: number) {
    const example = await this.prisma.example.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!example) throw new NotFoundException('Misol topilmadi');
  }
}