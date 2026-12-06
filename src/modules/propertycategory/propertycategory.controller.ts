import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { PropertycategoryService } from './propertycategory.service';
import { CreatePropertycategoryDto } from './dto/create-propertycategory.dto';
import { UpdatePropertycategoryDto } from './dto/update-propertycategory.dto';
import { FindPropertyCategoriesDto } from './dto/find-category-properties.dto';

@Controller('propertycategory')
export class PropertycategoryController {
  constructor(private readonly service: PropertycategoryService) {}

  @Post()
  @Requires('property-category:create')
  create(@Body() dto: CreatePropertycategoryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('property-category:get-all')
  findAll(@Query() query: FindPropertyCategoriesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('property-category:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('property-category:update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePropertycategoryDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('property-category:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}