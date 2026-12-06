import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Requires } from '../../common/decorator/requires.decorator';
import { PartofspeachService } from './partofspeach.service';
import { CreatePartofspeechDto } from './dto/create-partofspeach.dto';
import { UpdatePartofspeachDto } from './dto/update-partofspeach.dto';
import { FindPartsOfSpeechDto } from './dto/find-parts-of-speech.dto';
import { SetPropertyCategoriesDto } from './dto/set-property-categories.dto';

@Controller('partofspeach')
export class PartofspeachController {
  constructor(private readonly service: PartofspeachService) {}

  @Post()
  @Requires('part-of-speech:create')
  create(@Body() dto: CreatePartofspeechDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('part-of-speech:get-all')
  findAll(@Query() query: FindPartsOfSpeechDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('part-of-speech:get-one')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('part-of-speech:update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartofspeachDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('part-of-speech:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get(':id/property-categories')
  @Requires('part-of-speech:get-one')
  getPropertyCategories(@Param('id', ParseIntPipe) id: number) {
    return this.service.getPropertyCategories(id);
  }

  @Put(':id/property-categories')
  @Requires('part-of-speech:update')
  setPropertyCategories(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SetPropertyCategoriesDto,
  ) {
    return this.service.setPropertyCategories(id, dto);
  }
}