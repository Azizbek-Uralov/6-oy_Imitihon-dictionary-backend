import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { DictionaryService } from './dictionary.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { FindDictionariesDto } from './dto/find-dictionaries.dto';
import { DeleteDictionaryDto } from './dto/delete-dictionary.dto';

@ApiTags('Dictionary')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('dictionaries')
export class DictionaryController {
  constructor(private readonly service: DictionaryService) {}

  @Post()
  @Requires('dictionary:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: dictionary:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateDictionaryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('dictionary:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: dictionary:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindDictionariesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('dictionary:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: dictionary:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('dictionary:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: dictionary:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDictionaryDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/recount')
  @Requires('dictionary:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: dictionary:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  recount(@Param('id', ParseIntPipe) id: number) {
    return this.service.recount(id);
  }

  @Delete(':id')
  @Requires('dictionary:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: dictionary:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number, @Query() query: DeleteDictionaryDto) {
    return this.service.remove(id, query.force);
  }
}