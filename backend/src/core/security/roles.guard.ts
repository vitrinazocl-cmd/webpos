import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TenantContext } from '../tenancy/tenant.context';

export const ROLES_KEY = 'roles';
export type AppRole = 'super_admin' | 'dueno' | 'administrador' | 'cajero' | 'bodega';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<AppRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const currentRole = TenantContext.getRole() as AppRole;

    // Super Admin has master bypass across global capabilities
    if (currentRole === 'super_admin') {
      return true;
    }

    const hasPermission = requiredRoles.includes(currentRole);
    if (!hasPermission) {
      throw new ForbiddenException(
        `Acceso denegado: Se requiere rol [${requiredRoles.join(', ')}]. Tu rol actual es '${currentRole}'.`
      );
    }

    return true;
  }
}
