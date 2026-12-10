import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { PartOfSpeechResponseDto, PartOfSpeechPropertyCategoryResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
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
import { ApiQuery } from '@nestjs/swagger';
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

  @ApiRouteDocumentation(201, PartOfSpeechResponseDto, swaggerExamples.partOfSpeech, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'languageId must be an integer number' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'languageId must be an integer number' })
  @Post()
  @Requires('part-of-speech:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: part-of-speech:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePartofspeechDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, PartOfSpeechResponseDto, [swaggerExamples.partOfSpeech], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'languageId must be an integer number' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'languageId', required: false, type: Number, example: 1 })
  @Get()
  @Requires('part-of-speech:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindPartsOfSpeechDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, PartOfSpeechResponseDto, swaggerExamples.partOfSpeech, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of Speech not found' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of Speech not found' })
  @Get(':id')
  @Requires('part-of-speech:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, PartOfSpeechResponseDto, swaggerExamples.partOfSpeech, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of Speech not found' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of Speech not found' })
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

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "So'z turkumi o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Bu so'z turkumiga so'zlar bog'langan" }, { status: 404, message: 'Part of Speech not found' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Bu so'z turkumiga so'zlar bog'langan" }, { status: 404, message: 'Part of Speech not found' })
  @Delete(':id')
  @Requires('part-of-speech:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: part-of-speech:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @ApiRouteDocumentation(200, PartOfSpeechPropertyCategoryResponseDto, [{ id: 1, languageId: 2, title: 'Rang', description: 'Rang xususiyatlari', isMutuallyExclusive: false, position: 1, properties: [swaggerExamples.property] }], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of speech topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Part of speech topilmadi' })
  @Get(':id/property-categories')
  @Requires('part-of-speech:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: part-of-speech:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  getPropertyCategories(@Param('id', ParseIntPipe) id: number) {
    return this.service.getPropertyCategories(id);
  }

  @ApiRouteDocumentation(200, PartOfSpeechPropertyCategoryResponseDto, [{ id: 1, languageId: 2, title: 'Rang', description: 'Rang xususiyatlari', isMutuallyExclusive: false, position: 1, properties: [swaggerExamples.property] }], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi property category id lar topilmadi" }, { status: 404, message: 'Part of speech topilmadi' }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi property category id lar topilmadi" }, { status: 404, message: 'Part of speech topilmadi' })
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