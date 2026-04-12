import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Optionally check for public/global routes bypassing tenant checks
    const skipTenant = this.reflector.getAllAndOverride<boolean>('skipTenant', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (skipTenant) {
      return true;
    }

    const request = context.switchToHttp().getRequest();

    // Verify tenant context explicitly
    if (!request.tenantId) {
      throw new UnauthorizedException('Missing tenant context dynamically evaluated. Request denied.');
    }

    return true;
  }
}
