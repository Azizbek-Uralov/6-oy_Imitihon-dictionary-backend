import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { MeaningService } from './meaning.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { FindMeaningsDto } from './dto/find-meanings.dto';

@Controller('meanings')
export class MeaningController {
  constructor(private readonly service: MeaningService) {}

  @Post()
  @Requires('meaning:create')
  create(@Body() dto: CreateMeaningDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('meaning:get-all')
  findAll(@Query() query: FindMeaningsDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('meaning:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('meaning:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMeaningDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('meaning:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}