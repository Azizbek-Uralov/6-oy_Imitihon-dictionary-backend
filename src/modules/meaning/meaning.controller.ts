import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { MeaningResponseDto, MeaningDetailResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { MeaningService } from './meaning.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { FindMeaningsDto } from './dto/find-meanings.dto';

@ApiTags('Meaning')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('meanings')
export class MeaningController {
  constructor(private readonly service: MeaningService) {}

  @ApiRouteDocumentation(201, MeaningResponseDto, swaggerExamples.meaningCreated, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z topilmadi" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z topilmadi" })
  @Post()
  @Requires('meaning:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: meaning:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateMeaningDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, MeaningResponseDto, [swaggerExamples.meaning], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'wordId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'wordId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'cefrLevel', required: false, type: String, example: 'a1' })
  @ApiQuery({ name: 'search', required: false, type: String, example: 'book' })
  @Get()
  @Requires('meaning:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: meaning:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindMeaningsDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, MeaningDetailResponseDto, { ...swaggerExamples.meaning, word: { id: 1, value: 'book', dictionaryId: 1 }, examples: [swaggerExamples.example] }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Ma'no topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Ma'no topilmadi" })
  @Get(':id')
  @Requires('meaning:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: meaning:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, MeaningResponseDto, swaggerExamples.meaning, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ma'no bo'sh bo'lishi mumkin emas" }, { status: 404, message: "Ma'no topilmadi" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ma'no bo'sh bo'lishi mumkin emas" }, { status: 404, message: "Ma'no topilmadi" })
  @Patch(':id')
  @Requires('meaning:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: meaning:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMeaningDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Ma'no o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Ma'no topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Ma'no topilmadi" })
  @Delete(':id')
  @Requires('meaning:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: meaning:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}