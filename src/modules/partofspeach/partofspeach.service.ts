import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePartofspeechDto } from './dto/create-partofspeach.dto';
import { UpdatePartofspeachDto } from './dto/update-partofspeach.dto';
import { PrismaService } from '../../config/prisma/prisma.service';
import { FindPartsOfSpeechDto } from './dto/find-parts-of-speech.dto';
import { SetPropertyCategoriesDto } from './dto/set-property-categories.dto';

@Injectable()
export class PartofspeachService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPartofspeachDto: CreatePartofspeechDto) {
    const data = await this.prisma.partOfSpeech.create({
      data: createPartofspeachDto,
    });
    return data;
  }

  async findAll(query: FindPartsOfSpeechDto) {
    return this.prisma.partOfSpeech.findMany({
      where: { languageId: query.languageId },
      orderBy: { position: 'asc' },
    });
  }

  async findOne(id: number) {
    const data = await this.prisma.partOfSpeech.findUnique({ where: { id } });
    if (!data) throw new NotFoundException('Part of Speech not found');
    return data;
  }

  async update(id: number, updatePartofspeachDto: UpdatePartofspeachDto) {
    await this.findOne(id);
    const data = await this.prisma.partOfSpeech.update({
      where: { id },
      data: updatePartofspeachDto,
    });
    return data;
  }

  async remove(id: number) {
    await this.findOne(id);

    const words = await this.prisma.word.count({
      where: { partOfSpeechId: id },
    });
    if (words > 0) {
      throw new BadRequestException("Bu so'z turkumiga so'zlar bog'langan");
    }

    await this.prisma.$transaction([
      this.prisma.posPropertyCategory.deleteMany({
        where: { partOfSpeechId: id },
      }),
      this.prisma.partOfSpeech.delete({ where: { id } }),
    ]);
    return { message: "So'z turkumi o'chirildi" };
  }

  async getPropertyCategories(id: number) {
    const pos = await this.prisma.partOfSpeech.findUnique({
      where: { id },
      select: {
        propertyCategories: {
          orderBy: { propertyCategory: { position: 'asc' } },
          select: {
            propertyCategory: {
              include: { properties: { orderBy: { position: 'asc' } } },
            },
          },
        },
      },
    });
    if (!pos) throw new NotFoundException('Part of speech topilmadi');

    return pos.propertyCategories.map((link) => link.propertyCategory);
  }

  async setPropertyCategories(id: number, dto: SetPropertyCategoriesDto) {
    const pos = await this.prisma.partOfSpeech.findUnique({
      where: { id },
      select: { id: true, languageId: true },
    });
    if (!pos) throw new NotFoundException('Part of speech topilmadi');

    const categories = await this.prisma.propertyCategory.findMany({
      where: { id: { in: dto.propertyCategoryIds } },
      select: { id: true, languageId: true },
    });
    if (categories.length !== dto.propertyCategoryIds.length) {
      throw new BadRequestException("Ba'zi property category id lar topilmadi");
    }
    if (categories.some((c) => c.languageId !== pos.languageId)) {
      throw new BadRequestException(
        "Property category va so'z turkumi tili bir xil bo'lishi kerak",
      );
    }

    await this.prisma.$transaction([
      this.prisma.posPropertyCategory.deleteMany({
        where: { partOfSpeechId: id },
      }),
      this.prisma.posPropertyCategory.createMany({
        data: dto.propertyCategoryIds.map((propertyCategoryId) => ({
          partOfSpeechId: id,
          propertyCategoryId,
        })),
      }),
    ]);

    return this.getPropertyCategories(id);
  }
}
