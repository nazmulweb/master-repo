import { Controller, Post, Body, Get, UseGuards, UnauthorizedException } from '@nestjs/common';
import { TenantService } from './tenant.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { SkipTenant } from '../../core/decorators/skip-tenant.decorator';
import { CurrentTenant } from '../../core/decorators/current-tenant.decorator';
import { Tenant } from './entities/tenant.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('tenants')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Post()
  @SkipTenant() // Bypasses the Global TenantGuard
  async createTenant(@Body() createTenantDto: CreateTenantDto) {
    return this.tenantService.createTenant(createTenantDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @SkipTenant() // Let SuperAdmin bypass Subdomain restraints safely!
  async getAllTenants(@CurrentUser() user: any) {
     if (user.role !== 'SUPER_ADMIN') {
       throw new UnauthorizedException('System-level restriction breached. SaaS SuperAdmins strictly only!');
     }
     return this.tenantService.getAllTenants();
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  // Protected inherently by the middleware & global guard, extracting current from subdomains
  async getCurrentTenant(@CurrentTenant() tenant: Tenant) {
    return this.tenantService.getTenantById(tenant.id);
  }
}
