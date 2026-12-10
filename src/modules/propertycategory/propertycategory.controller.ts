import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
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

  @Post()
  @Requires('property-category:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: property-category:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePropertycategoryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('property-category:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: property-category:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPropertyCategoriesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('property-category:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: property-category:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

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

  @Delete(':id')
  @Requires('property-category:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: property-category:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}