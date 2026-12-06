import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { PronunciationCategoryService } from './pronunciationcategory.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciationcategory.dto';
import { UpdatePronunciationcategoryDto } from './dto/update-pronunciationcategory.dto';
import { FindPronunciationCategoriesDto } from './dto/find-pronunciationcategories.dto';

@Controller('pronunciationcategory')
export class PronunciationCategoryController {
  constructor(private readonly service: PronunciationCategoryService) {}

  @Post()
  @Requires('pronunciation-category:create')
  create(@Body() dto: CreatePronunciationCategoryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('pronunciation-category:get-all')
  findAll(@Query() query: FindPronunciationCategoriesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('pronunciation-category:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('pronunciation-category:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationcategoryDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('pronunciation-category:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}