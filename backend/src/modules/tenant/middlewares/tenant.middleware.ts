import { Injectable, NestMiddleware, NotFoundException, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant, TenantStatus, SubscriptionPlan } from '../entities/tenant.entity';

export interface TenantRequest extends Request {
  tenantId: string;
  tenant: Tenant;
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>,
  ) {}

  async use(req: TenantRequest, res: Response, next: NextFunction) {
    const host = req.headers.host;
    
    if (!host) {
      throw new BadRequestException('Host header is required to resolve tenant');
    }

    let subdomain = '';

    // Handle local development (e.g., mytenant.localhost:3000) vs production (e.g., mytenant.example.com)
    const hostParts = host.split('.');
    
    if (host.includes('localhost') && hostParts.length > 1) {
      subdomain = hostParts[0];
    } else if (!host.includes('localhost') && hostParts.length >= 3) {
      subdomain = hostParts[0];
    }

    // Fallback to explicit header if subdomain resolution isn't possible (useful for certain API gateways/proxies or dev)
    if (!subdomain || subdomain === 'www') {
      const headerSubdomain = req.headers['x-tenant-subdomain'] as string;
      if (headerSubdomain) {
        subdomain = headerSubdomain;
      }
    }

    // If still no subdomain, handle as invalid request depending on architecture
    if (!subdomain) {
      throw new BadRequestException('Tenant subdomain is missing');
    }

    // Query database for tenant
    const tenant = await this.tenantRepository.findOne({
      where: { subdomain },
    });

    if (!tenant) {
      throw new NotFoundException(`Tenant configuration for subdomain '${subdomain}' not found`);
    }

    if (tenant.status !== TenantStatus.ACTIVE) {
      throw new UnauthorizedException(`Tenant account is currently ${tenant.status.toLowerCase()}`);
    }

    // Actively enforce 10-day SaaS trial offsets globally protecting unbilled usages natively
    if (tenant.plan === SubscriptionPlan.FREE && tenant.trialEndsAt) {
      if (new Date() > tenant.trialEndsAt) {
        throw new UnauthorizedException('Your 10-day free trial has expired! Please upgrade your dashboard subscription to continue operating.');
      }
    }

    // Attach to the request
    req.tenantId = tenant.id;
    req.tenant = tenant;

    next();
  }
}
