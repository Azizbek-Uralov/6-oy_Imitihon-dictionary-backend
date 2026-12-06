import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { WordService } from './word.service';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { FindWordsDto } from './dto/find-words.dto';

@Controller('words')
export class WordController {
  constructor(private readonly service: WordService) {}

  @Post()
  @Requires('word:create')
  create(@Body() dto: CreateWordDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('word:get-all')
  findAll(@Query() query: FindWordsDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('word:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('word:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWordDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('word:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}