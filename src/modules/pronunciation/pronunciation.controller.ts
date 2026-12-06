import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { PronunciationService } from './pronunciation.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { FindPronunciationsDto } from './dto/find-pronunciations.dto';

@Controller('pronunciations')
export class PronunciationController {
  constructor(private readonly service: PronunciationService) {}

  @Post()
  @Requires('pronunciation:create')
  create(@Body() dto: CreatePronunciationDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('pronunciation:get-all')
  findAll(@Query() query: FindPronunciationsDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('pronunciation:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('pronunciation:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('pronunciation:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}