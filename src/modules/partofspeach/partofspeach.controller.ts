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
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { PartofspeachService } from './partofspeach.service';
import { CreatePartofspeechDto } from './dto/create-partofspeach.dto';
import { UpdatePartofspeachDto } from './dto/update-partofspeach.dto';
import { FindPartsOfSpeechDto } from './dto/find-parts-of-speech.dto';
import { SetPropertyCategoriesDto } from './dto/set-property-categories.dto';

@ApiTags('Partofspeach')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('partofspeach')
export class PartofspeachController {
  constructor(private readonly service: PartofspeachService) {}

  @Post()
  @Requires('part-of-speech:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: part-of-speech:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePartofspeechDto) {
    return this.service.create(dto);
  }

  @Get()
  @Requires('part-of-speech:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPartsOfSpeechDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  @Requires('part-of-speech:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Requires('part-of-speech:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: part-of-speech:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartofspeachDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @Requires('part-of-speech:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: part-of-speech:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get(':id/property-categories')
  @Requires('part-of-speech:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  getPropertyCategories(@Param('id', ParseIntPipe) id: number) {
    return this.service.getPropertyCategories(id);
  }

  @Put(':id/property-categories')
  @Requires('part-of-speech:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: part-of-speech:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  setPropertyCategories(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SetPropertyCategoriesDto,
  ) {
    return this.service.setPropertyCategories(id, dto);
  }
}