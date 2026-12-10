import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { DictionaryResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { DictionaryService } from './dictionary.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { FindDictionariesDto } from './dto/find-dictionaries.dto';
import { DeleteDictionaryDto } from './dto/delete-dictionary.dto';

@ApiTags('Dictionary')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('dictionaries')
export class DictionaryController {
  constructor(private readonly service: DictionaryService) {}

  @ApiRouteDocumentation(201, DictionaryResponseDto, { ...swaggerExamples.dictionary, wordCount: 0 }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Manba va maqsad til bir xil bo'lishi mumkin emas" }, { status: 409, message: "Bunday nomli va tilli lug'at allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Manba va maqsad til bir xil bo'lishi mumkin emas" }, { status: 409, message: "Bunday nomli va tilli lug'at allaqachon mavjud" })
  @Post()
  @Requires('dictionary:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: dictionary:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateDictionaryDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, DictionaryResponseDto, [swaggerExamples.dictionary], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'sourceLanguageId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'search', required: false, type: String, example: 'book' })
  @ApiQuery({ name: 'sourceLanguageId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'targetLanguageId', required: false, type: Number, example: 2 })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean, example: true })
  @Get()
  @Requires('dictionary:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: dictionary:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindDictionariesDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, DictionaryResponseDto, swaggerExamples.dictionary, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Lug'at topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Lug'at topilmadi" })
  @Get(':id')
  @Requires('dictionary:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: dictionary:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, DictionaryResponseDto, swaggerExamples.dictionary, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'zlari bor lug'atning tillarini o'zgartirish bo'lmaydi" }, { status: 404, message: "Lug'at topilmadi" }, { status: 409, message: "Bunday nomli va tilli lug'at allaqachon mavjud" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "So'zlari bor lug'atning tillarini o'zgartirish bo'lmaydi" }, { status: 404, message: "Lug'at topilmadi" }, { status: 409, message: "Bunday nomli va tilli lug'at allaqachon mavjud" })
  @Patch(':id')
  @Requires('dictionary:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: dictionary:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDictionaryDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, DictionaryResponseDto, swaggerExamples.dictionary, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Lug'at topilmadi" }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: "Lug'at topilmadi" })
  @Patch(':id/recount')
  @Requires('dictionary:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: dictionary:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  recount(@Param('id', ParseIntPipe) id: number) {
    return this.service.recount(id);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Lug'at o'chirildi." }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Lug'atda 1 ta so'z bor. Baribir o'chirish uchun ?force=true yuboring" }, { status: 404, message: "Lug'at topilmadi" }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Lug'atda 1 ta so'z bor. Baribir o'chirish uchun ?force=true yuboring" }, { status: 404, message: "Lug'at topilmadi" })
  @ApiQuery({ name: 'force', required: false, type: Boolean, example: true })
  @Delete(':id')
  @Requires('dictionary:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: dictionary:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number, @Query() query: DeleteDictionaryDto) {
    return this.service.remove(id, query.force);
  }
}