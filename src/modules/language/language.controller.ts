import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import {
  LanguageResponseDto,
  LanguageDeleteResponseDto,
} from './dto/response.dto';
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
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import { LanguageService } from './language.service';
import { CreateLanguageDto } from './dto/create-language';
import { UpdateLanguageDto } from './dto/update-language';

@ApiTags('Language')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('languages')
export class LanguageController {
  constructor(private readonly service: LanguageService) {}

  @ApiRouteDocumentation(
    201,
    LanguageResponseDto,
    swaggerExamples.languageCreatedUzbek,
    [
      { status: 401, message: 'Token topilmadi' },
      { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
      { status: 409, message: 'Language already exists' },
      { status: 400, message: 'title should not be empty' },
    ],
    false,
  )
  @ApiErrors(
    { status: 401, message: 'Token topilmadi' },
    { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
    { status: 409, message: 'Language already exists' },
    { status: 400, message: 'title should not be empty' },
  )
  @Post()
  @Requires('language:create')
  @ApiOperation({
    summary: 'Maʼlumotni yaratish',
    description: 'Ruxsat: language:create',
  })
  @ApiResponse({
    status: 201,
    description: 'Muvaffaqiyatli javob',
    schema: { example: { id: 1 } },
  })
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: language:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateLanguageDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(
    200,
    LanguageResponseDto,
    [swaggerExamples.languageEnglish, swaggerExamples.languageUzbek],
    [
      { status: 401, message: 'Token topilmadi' },
      { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
    ],
    true,
  )
  @ApiErrors(
    { status: 401, message: 'Token topilmadi' },
    { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
  )
  @Get()
  @Requires('language:get-all')
  @ApiOperation({
    summary: 'Maʼlumotni koʻrish',
    description: 'Ruxsat: language:get-all',
  })
  @ApiResponse({
    status: 200,
    description: 'Muvaffaqiyatli javob',
    schema: { example: { id: 1 } },
  })
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: language:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll() {
    return this.service.findAll();
  }

  @ApiRouteDocumentation(
    200,
    LanguageResponseDto,
    swaggerExamples.languageEnglish,
    [
      { status: 401, message: 'Token topilmadi' },
      { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
      { status: 404, message: 'Til topilmadi' },
      {
        status: 400,
        message: 'Validation failed (numeric string is expected)',
      },
    ],
    false,
  )
  @ApiErrors(
    { status: 401, message: 'Token topilmadi' },
    { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
    { status: 404, message: 'Til topilmadi' },
    { status: 400, message: 'Validation failed (numeric string is expected)' },
  )
  @Get(':id')
  @Requires('language:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: language:get-one' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  @ApiOperation({
    summary: 'Maʼlumotni koʻrish',
    description: 'Ruxsat: language:get-one',
  })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({
    status: 200,
    description: 'Muvaffaqiyatli javob',
    schema: { example: { id: 1 } },
  })
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: language:get-one' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiErrors({ status: 400, message: 'Validation failed (numeric string is expected)' })
  @ApiRouteDocumentation(
    200,
    LanguageResponseDto,
    swaggerExamples.languageEnglish,
    [
      { status: 401, message: 'Token topilmadi' },
      { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
      {
        status: 400,
        message:
          "Tilga lug'atlar bog'langanligi sabab til kodini o'zgartirib bo'lmaydi",
      },
      { status: 404, message: 'Til topilmaidi' },
      { status: 409, message: 'This language already exists' },
    ],
    false,
  )
  @ApiErrors(
    { status: 401, message: 'Token topilmadi' },
    { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
    {
      status: 400,
      message:
        "Tilga lug'atlar bog'langanligi sabab til kodini o'zgartirib bo'lmaydi",
    },
    { status: 404, message: 'Til topilmaidi' },
    { status: 409, message: 'This language already exists' },
  )
  @Patch(':id')
  @Requires('language:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: language:update' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  @ApiOperation({
    summary: 'Maʼlumotni yangilash',
    description: 'Ruxsat: language:update',
  })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({
    status: 200,
    description: 'Muvaffaqiyatli javob',
    schema: { example: { id: 1 } },
  })
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: language:update' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLanguageDto,
  ) {
    return this.service.update(id, dto);
  }

  @ApiErrors({ status: 400, message: 'Validation failed (numeric string is expected)' })
  @ApiRouteDocumentation(
    200,
    LanguageDeleteResponseDto,
    { mesage: "Til o'chirildi" },
    [
      { status: 401, message: 'Token topilmadi' },
      { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
      {
        status: 400,
        message:
          "Til ishlatilmoqda (so'z turlar, kategoriyalar yoki lug'atlar bog'langan), avval ularni o'chiring",
      },
      { status: 404, message: 'Til topilmadi' },
    ],
    false,
  )
  @ApiErrors(
    { status: 401, message: 'Token topilmadi' },
    { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" },
    {
      status: 400,
      message:
        "Til ishlatilmoqda (so'z turlar, kategoriyalar yoki lug'atlar bog'langan), avval ularni o'chiring",
    },
    { status: 404, message: 'Til topilmadi' },
  )
  @Delete(':id')
  @Requires('language:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: language:delete' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  @ApiOperation({
    summary: 'Maʼlumotni oʻchirish',
    description: 'Ruxsat: language:delete',
  })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({
    status: 200,
    description: 'Muvaffaqiyatli javob',
    schema: { example: { id: 1 } },
  })
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: language:delete' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
