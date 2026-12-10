import { ApiRouteDocumentation } from '../../common/swagger/api-route-documentation.decorator';
import { MessageResponseDto } from '../../common/swagger/message-response.dto';
import { ApiErrors } from '../../common/swagger/api-errors.decorator';
import { swaggerExamples } from '../../common/swagger/examples';
import { UserResponseDto, UserPageResponseDto } from './dto/response.dto';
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
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';
import { Requires } from '../../common/decorator/requires.decorator';
import type { RequestUser } from '../../common/interface/request-user.interface';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { FindUsersDto } from './dto/find-users.dto';
import { AssignRolesDto } from './dto/assign-roles.dto';

@ApiTags('Users')
@ApiBearerAuth()
@ApiCookieAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @ApiRouteDocumentation(201, UserResponseDto, swaggerExamples.user, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bu username band' }, { status: 400, message: 'username must be longer than or equal to 3 characters' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 409, message: 'Bu username band' }, { status: 400, message: 'username must be longer than or equal to 3 characters' })
  @Post()
  @Requires('user:create')
  @ApiOperation({ summary: 'Maʼlumotni yaratish', description: 'Ruxsat: user:create' })
  @ApiResponse({ status: 201, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  create(@Body() dto: CreateUserDto) {
    return this.service.create(dto);
  }

  @ApiRouteDocumentation(200, UserPageResponseDto, { items: [swaggerExamples.user], meta: swaggerExamples.pageMeta }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: 'roleId must be an integer number' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" })
  @ApiQuery({ name: 'search', required: false, type: String, example: 'book' })
  @ApiQuery({ name: 'roleId', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @Get()
  @Requires('user:get-all')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: user:get-all' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findAll(@Query() query: FindUsersDto) {
    return this.service.findAll(query);
  }

  @ApiRouteDocumentation(200, UserResponseDto, swaggerExamples.user, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Foydalanuvchi topilmadi' }, { status: 400, message: 'Validation failed (numeric string is expected)' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Foydalanuvchi topilmadi' })
  @Get(':id')
  @Requires('user:get-one')
  @ApiOperation({ summary: 'Maʼlumotni koʻrish', description: 'Ruxsat: user:get-one' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiRouteDocumentation(200, UserResponseDto, swaggerExamples.user, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Foydalanuvchi topilmadi' }, { status: 409, message: 'Bu username band' }, { status: 400, message: 'value must be a string' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 404, message: 'Foydalanuvchi topilmadi' }, { status: 409, message: 'Bu username band' })
  @Patch(':id')
  @Requires('user:update')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: user:update' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    return this.service.update(id, dto);
  }

  @ApiRouteDocumentation(200, MessageResponseDto, { message: "Foydalanuvchi o'chirildi" }, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "O'zingizni o'chira olmaysiz" }, { status: 404, message: 'Foydalanuvchi topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "O'zingizni o'chira olmaysiz" }, { status: 404, message: 'Foydalanuvchi topilmadi' })
  @Delete(':id')
  @Requires('user:delete')
  @ApiOperation({ summary: 'Maʼlumotni oʻchirish', description: 'Ruxsat: user:delete' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: RequestUser,
  ) {
    return this.service.remove(id, user.id);
  }

  @ApiRouteDocumentation(200, UserResponseDto, swaggerExamples.user, [{ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi role id lar topilmadi" }, { status: 404, message: 'Foydalanuvchi topilmadi' }], false)
  @ApiErrors({ status: 401, message: 'Token topilmadi' }, { status: 403, message: "Sizda bu amal uchun ruxsat yo'q" }, { status: 400, message: "Ba'zi role id lar topilmadi" }, { status: 404, message: 'Foydalanuvchi topilmadi' })
  @Put(':id/roles')
  @Requires('user:assign-roles')
  @ApiOperation({ summary: 'Maʼlumotni yangilash', description: 'Ruxsat: user:assign-roles' })
  @ApiParam({ name: 'id', example: 1, description: 'Yozuv identifikatori' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli javob', schema: { example: { id: 1 } } })
  assignRoles(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AssignRolesDto,
  ) {
    return this.service.assignRoles(id, dto);
  }
}
