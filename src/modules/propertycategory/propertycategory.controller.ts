import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { PropertyCategoryResponseDto, PropertyCategoryDetailResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { PropertycategoryService } from './propertycategory.service';
import { CreatePropertycategoryDto } from './dto/create-propertycategory.dto';
import { UpdatePropertycategoryDto } from './dto/update-propertycategory.dto';
import { FindPropertyCategoriesDto } from './dto/find-category-properties.dto';

@ApiTags('Propertycategory')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('propertycategory')
export class PropertycategoryController {
  constructor(private readonly service: PropertycategoryService) {}

  @ApiRouteDocumentation(201, PropertyCategoryResponseDto, swaggerExamples.propertyCategoryCreated, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Til topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Til topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' })
  @Post()
  @Requires('property-category:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: property-category:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePropertycategoryDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, PropertyCategoryResponseDto, [swaggerExamples.propertyCategory], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'languageId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'languageId', required: false, type: Number, example: 2 })
  @Get()
  @Requires('property-category:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: property-category:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPropertyCategoriesDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, PropertyCategoryDetailResponseDto, { ...swaggerExamples.propertyCategory, language: { id: 2, title: 'Uzbek', shortCode: 'uz' }, partsOfSpeech: [swaggerExamples.partOfSpeech] }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Property category topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Property category topilmadi' })
  @Get(':id')
  @Requires('property-category:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: property-category:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, PropertyCategoryResponseDto, swaggerExamples.propertyCategory, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z turkumlariga biriktirilgan kategoriyaning tilini o'zgartirib bo'lmaydi" }, { status: 404, message: 'Property category topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z turkumlariga biriktirilgan kategoriyaning tilini o'zgartirib bo'lmaydi" }, { status: 404, message: 'Property category topilmadi' }, { status: 409, message: 'Bu tilda bunday nomli kategoriya allaqachon mavjud' })
  @Patch(':id')
  @Requires('property-category:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: property-category:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePropertycategoryDto,
  ) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Property category o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Kategoriyada 1 ta property bor, avval ularni o'chiring" }, { status: 404, message: 'Property category topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Kategoriyada 1 ta property bor, avval ularni o'chiring" }, { status: 404, message: 'Property category topilmadi' })
  @Delete(':id')
  @Requires('property-category:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: property-category:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}