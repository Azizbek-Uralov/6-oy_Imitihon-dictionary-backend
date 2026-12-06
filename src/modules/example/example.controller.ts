import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { ExampleService } from './example.service';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { FindExamplesDto } from './dto/find-examples.dto';

@Controller('examples')
export class ExampleController {
  constructor(private readonly service: ExampleService) {}

  @Post()
  @Requires('example:create')
  create(@Body() dto: CreateExampleDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('example:get-all')
  findAll(@Query() query: FindExamplesDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('example:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('example:update')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateExampleDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('example:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}