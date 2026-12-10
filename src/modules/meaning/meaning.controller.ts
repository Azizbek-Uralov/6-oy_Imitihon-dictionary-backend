import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { MeaningService } from './meaning.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { FindMeaningsDto } from './dto/find-meanings.dto';

@ApiTags('Meaning')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('meanings')
export class MeaningController {
  constructor(private readonly service: MeaningService) {}

  @Post()
  @Requires('meaning:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: meaning:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateMeaningDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('meaning:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: meaning:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindMeaningsDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('meaning:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: meaning:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('meaning:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: meaning:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMeaningDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('meaning:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: meaning:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}