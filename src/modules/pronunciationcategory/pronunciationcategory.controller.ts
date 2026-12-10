import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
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

  @Post()
  @Requires('pronunciation-category:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: pronunciation-category:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePronunciationCategoryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('pronunciation-category:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation-category:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPronunciationCategoriesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('pronunciation-category:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation-category:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('pronunciation-category:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: pronunciation-category:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationcategoryDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('pronunciation-category:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: pronunciation-category:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}