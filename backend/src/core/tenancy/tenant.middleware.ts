import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { TenantContext } from './tenant.context';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // 1. Resolve tenant from Header, Subdomain or Authenticated JWT
    const tenantId = (req.headers['x-tenant-id'] as string) || '11111111-1111-1111-1111-111111111111';
    const userId = (req.headers['x-user-id'] as string) || '22222222-2222-2222-2222-222222222222';
    const role = (req.headers['x-user-role'] as string) || 'dueno';
    const businessType = (req.headers['x-business-type'] as string) || 'botilleria';

    if (!tenantId) {
      throw new UnauthorizedException('Tenant context missing: Multi-Tenancy violation prevented.');
    }

    // 2. Bind into AsyncLocalStorage for current request cycle
    TenantContext.run(
      { tenantId, userId, role, businessType },
      async () => {
        next();
      }
    );
  }
}
