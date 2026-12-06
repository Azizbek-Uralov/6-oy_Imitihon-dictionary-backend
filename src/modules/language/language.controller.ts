import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { LanguageService } from './language.service';
import { CreateLanguageDto } from './dto/create-language';
import { UpdateLanguageDto } from './dto/update-language';

@Controller('languages')
export class LanguageController {
  constructor(private readonly service: LanguageService) {}

  @Post()
  @Requires('language:create')
  create(@Body() dto: CreateLanguageDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('language:get-all')
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @Requires('language:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('language:update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLanguageDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('language:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
