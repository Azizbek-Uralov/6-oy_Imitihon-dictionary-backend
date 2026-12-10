import { ApiRouteDocumentation } from '../../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../../common/swagger/examples';
import { PermissionResponseDto } from './dto/response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../../common/decorator/requires.decorator';
import { PermissionService } from './permission.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@ApiTags('Permission')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('permissions')
export class PermissionController {
  constructor(private readonly service: PermissionService) {}

  @ApiRouteDocumentation(201, PermissionResponseDto, swaggerExamples.permission, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bunday resource va action allaqachon mavjud' }, { status: 400, message: 'resource must be longer than or equal to 1 characters' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bunday resource va action allaqachon mavjud' })
  @Post()
  @Requires('permission:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: permission:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreatePermissionDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, PermissionResponseDto, [swaggerExamples.permission], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @Get()
  @Requires('permission:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: permission:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll() {
    return this.service.findAll();
  }

  @ApiRouteDocumentation(200, PermissionResponseDto, swaggerExamples.permission, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Permission Topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Permission Topilmadi' })
  @Get(':id')
  @Requires('permission:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: permission:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, PermissionResponseDto, swaggerExamples.permission, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Permission Topilmadi' }, { status: 409, message: 'Bunday resource va action allaqachon mavjud' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Permission Topilmadi' }, { status: 409, message: 'Bunday resource va action allaqachon mavjud' })
  @Patch(':id')
  @Requires('permission:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: permission:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePermissionDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, PermissionResponseDto, swaggerExamples.permission, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Permission ishlatilmoqda, avval uni olib tashlang' }, { status: 404, message: 'Permission Topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Permission ishlatilmoqda, avval uni olib tashlang' }, { status: 404, message: 'Permission Topilmadi' })
  @Delete(':id')
  @Requires('permission:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: permission:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}