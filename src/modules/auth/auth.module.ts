import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { PermissionController } from './perimission/permission.controller';
import { RoleController } from './role/role.controller';
import { AuthService } from './auth.service';
import { PermissionService } from './perimission/permission.service';
import { PerimissionCacheService } from './permission-cache.service';
import { RoleService } from './role/role.service';

@Module({
  controllers: [AuthController, PermissionController, RoleController],
  providers: [
    AuthService,
    PermissionService,
    PerimissionCacheService,
    RoleService,
  ],
  exports: [PerimissionCacheService],
})
export class AuthModule {}
