import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { PronunciationResponseDto, PronunciationDetailResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { PronunciationService } from './pronunciation.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { FindPronunciationsDto } from './dto/find-pronunciations.dto';

@ApiTags('Pronunciation')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('pronunciations')
export class PronunciationController {
  constructor(private readonly service: PronunciationService) {}

  @ApiRouteDocumentation(201, PronunciationResponseDto, swaggerExamples.pronunciation, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z topilmadi" }, { status: 409, message: "Bu so'z va kategoriya uchun bunday talaffuz allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z topilmadi" }, { status: 409, message: "Bu so'z va kategoriya uchun bunday talaffuz allaqachon mavjud" })
  @Post()
  @Requires('pronunciation:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: pronunciation:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePronunciationDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, PronunciationResponseDto, [swaggerExamples.pronunciation], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'wordId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'wordId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'categoryId', required: false, type: Number, example: 1 })
  @Get()
  @Requires('pronunciation:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPronunciationsDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, PronunciationDetailResponseDto, { ...swaggerExamples.pronunciation, word: { id: 1, value: 'book', dictionaryId: 1 } }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Talaffuz topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Talaffuz topilmadi' })
  @Get(':id')
  @Requires('pronunciation:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: pronunciation:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, PronunciationResponseDto, swaggerExamples.pronunciation, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Pronunciation category topilmadi' }, { status: 404, message: 'Talaffuz topilmadi' }, { status: 409, message: "Bu so'z va kategoriya uchun bunday talaffuz allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Pronunciation category topilmadi' }, { status: 404, message: 'Talaffuz topilmadi' }, { status: 409, message: "Bu so'z va kategoriya uchun bunday talaffuz allaqachon mavjud" })
  @Patch(':id')
  @Requires('pronunciation:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: pronunciation:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePronunciationDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Talaffuz o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Talaffuz topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Talaffuz topilmadi' })
  @Delete(':id')
  @Requires('pronunciation:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: pronunciation:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}