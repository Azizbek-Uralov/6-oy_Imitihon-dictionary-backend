import { ApiRouteDocumentation } from '../../../common/swagger/api-route-documentation.decorator';
import { ApiErrors } from '../../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../../common/swagger/examples';
import { RoleResponseDto, RoleDetailResponseDto } from './dto/response.dto';
import { MessageResponseDto } from '../../../common/swagger/message-response.dto';
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put,
} from '@nestjs/common';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../../common/decorator/requires.decorator';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { SetRolePermissionsDto } from './dto/set-role-permissions.dto';

@ApiTags('Role')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('roles')
export class RoleController {
  constructor(private readonly service: RoleService) {}

  @ApiRouteDocumentation(201, RoleResponseDto, swaggerExamples.role, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bunday nomli role allaqachon mavjud' }, { status: 400, message: 'title must be longer than or equal to 1 characters' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bunday nomli role allaqachon mavjud' })
  @Post()
  @Requires('role:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: role:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateRoleDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, RoleResponseDto, [swaggerExamples.role], [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }], true)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @Get()
  @Requires('role:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: role:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll() {
    return this.service.findAll();
  }

  @ApiRouteDocumentation(200, RoleDetailResponseDto, { ...swaggerExamples.role, permissions: [swaggerExamples.permission] }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Role topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Role topilmadi' })
  @Get(':id')
  @Requires('role:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: role:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, RoleResponseDto, swaggerExamples.role, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Role topilmadi' }, { status: 409, message: 'Bunday nomli role allaqachon mavjud' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Role topilmadi' }, { status: 409, message: 'Bunday nomli role allaqachon mavjud' })
  @Patch(':id')
  @Requires('role:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: role:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRoleDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, undefined, null, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Role foydalanuvchilarga biriktirilgan' }, { status: 404, message: 'Role topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'Role foydalanuvchilarga biriktirilgan' }, { status: 404, message: 'Role topilmadi' })
  @Delete(':id')
  @Requires('role:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: role:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @ApiRouteDocumentation(200, RoleDetailResponseDto, { ...swaggerExamples.role, permissions: [swaggerExamples.permission] }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi permission id lar topilmadi" }, { status: 404, message: 'Role topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi permission id lar topilmadi" }, { status: 404, message: 'Role topilmadi' })
  @Put(':id/permissions')
  @Requires('role:assign-permissions')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: role:assign-permissions' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  setPermissions(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SetRolePermissionsDto,
  ) {
    return this.service.setPermissions(id, dto);
  }
}