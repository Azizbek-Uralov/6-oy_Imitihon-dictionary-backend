import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { PronunciationCategoryResponseDto, PronunciationCategoryDetailResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { PronunciationCategoryService } from './pronunciationcategory.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciationcategory.dto';
import { UpdatePronunciationcategoryDto } from './dto/update-pronunciationcategory.dto';
import { FindPronunciationCategoriesDto } from './dto/find-pronunciationcategories.dto';

@ApiTags('Pronunciation Category')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('pronunciationcategory')
export class PronunciationCategoryController {
  constructor(private readonly service: PronunciationCategoryService) {}

  @ApiRouteDocumentation(201, PronunciationCategoryResponseDto, swaggerExamples.pronunciationCategory, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Til topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Til topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' })
  @Post()
  @Requires('pronunciation-category:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: pronunciation-category:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePronunciationCategoryDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, PronunciationCategoryResponseDto, [swaggerExamples.pronunciationCategory], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'languageId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'languageId', required: false, type: Number, example: 1 })
  @Get()
  @Requires('pronunciation-category:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation-category:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPronunciationCategoriesDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, PronunciationCategoryDetailResponseDto, { ...swaggerExamples.pronunciationCategory, language: { id: 1, title: 'English', shortCode: 'en' } }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Pronunciation category topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Pronunciation category topilmadi' })
  @Get(':id')
  @Requires('pronunciation-category:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation-category:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, PronunciationCategoryResponseDto, swaggerExamples.pronunciationCategory, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Talaffuzlar bog'langan kategoriyaning tilini o'zgartirib bo'lmaydi" }, { status: 404, message: 'Pronunciation category topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Talaffuzlar bog'langan kategoriyaning tilini o'zgartirib bo'lmaydi" }, { status: 404, message: 'Pronunciation category topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' })
  @Patch(':id')
  @Requires('pronunciation-category:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: pronunciation-category:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationcategoryDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Pronunciation category o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Bu kategoriyaga talaffuzlar bog'langan, avval ularni o'chiring" }, { status: 404, message: 'Pronunciation category topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Bu kategoriyaga talaffuzlar bog'langan, avval ularni o'chiring" }, { status: 404, message: 'Pronunciation category topilmadi' })
  @Delete(':id')
  @Requires('pronunciation-category:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: pronunciation-category:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}