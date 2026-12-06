import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { DictionaryService } from './dictionary.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { FindDictionariesDto } from './dto/find-dictionaries.dto';
import { DeleteDictionaryDto } from './dto/delete-dictionary.dto';

@Controller('dictionaries')
export class DictionaryController {
  constructor(private readonly service: DictionaryService) {}

  @Post()
  @Requires('dictionary:create')
  create(@Body() dto: CreateDictionaryDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('dictionary:get-all')
  findAll(@Query() query: FindDictionariesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('dictionary:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('dictionary:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDictionaryDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/recount')
  @Requires('dictionary:update')
  recount(@Param('id', ParseIntPipe) id: number) {
    return this.service.recount(id);
  }

  @Delete(':id')
  @Requires('dictionary:delete')
  remove(@Param('id', ParseIntPipe) id: number, @Query() query: DeleteDictionaryDto) {
    return this.service.remove(id, query.force);
  }
}