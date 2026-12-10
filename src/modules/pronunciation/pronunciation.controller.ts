import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { PronunciationService } from './pronunciation.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { FindPronunciationsDto } from './dto/find-pronunciations.dto';

@ApiTags('Pronunciation')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('pronunciations')
export class PronunciationController {
  constructor(private readonly service: PronunciationService) {}

  @Post()
  @Requires('pronunciation:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: pronunciation:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePronunciationDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('pronunciation:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPronunciationsDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('pronunciation:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('pronunciation:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: pronunciation:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('pronunciation:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: pronunciation:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}