import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { WordResponseDto, WordDetailResponseDto, WordPageResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { WordService } from './word.service';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { FindWordsDto } from './dto/find-words.dto';

@ApiTags('Word')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('words')
export class WordController {
  constructor(private readonly service: WordService) {}

  @ApiRouteDocumentation(201, WordResponseDto, swaggerExamples.word, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Lug'at topilmadi" }, { status: 409, message: "Bu lug'atda shu turkumda bunday so'z allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Lug'at topilmadi" }, { status: 409, message: "Bu lug'atda shu turkumda bunday so'z allaqachon mavjud" })
  @Post()
  @Requires('word:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: word:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateWordDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, WordPageResponseDto, { items: [swaggerExamples.word], meta: swaggerExamples.pageMeta }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'dictionaryId must be an integer number' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'search', required: false, type: String, example: 'book' })
  @ApiQuery({ name: 'dictionaryId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'partOfSpeechId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @Get()
  @Requires('word:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: word:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindWordsDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, WordDetailResponseDto, { ...swaggerExamples.word, dictionary: { id: 1, title: 'English–Uzbek', sourceLanguageId: 1, targetLanguageId: 2 }, meanings: [{ ...swaggerExamples.meaning, examples: [swaggerExamples.example] }], pronunciations: [swaggerExamples.pronunciation] }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "So'z topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "So'z topilmadi" })
  @Get(':id')
  @Requires('word:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: word:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, WordResponseDto, swaggerExamples.word, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z turkumi topilmadi" }, { status: 404, message: "So'z topilmadi" }, { status: 409, message: "Bu lug'atda shu turkumda bunday so'z allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'z turkumi topilmadi" }, { status: 404, message: "So'z topilmadi" }, { status: 409, message: "Bu lug'atda shu turkumda bunday so'z allaqachon mavjud" })
  @Patch(':id')
  @Requires('word:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: word:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWordDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "So'z o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "So'z topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "So'z topilmadi" })
  @Delete(':id')
  @Requires('word:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: word:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}