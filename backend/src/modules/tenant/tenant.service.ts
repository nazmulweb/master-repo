import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant, SubscriptionPlan } from './entities/tenant.entity';
import { CreateTenantDto } from './dto/create-tenant.dto';

@Injectable()
export class TenantService {
  constructor(
    @InjectRepository(Tenant)
    private readonly tenantRepository: Repository<Tenant>,
  ) {}

  async createTenant(dto: CreateTenantDto): Promise<Tenant> {
    const existing = await this.tenantRepository.findOne({ where: { subdomain: dto.subdomain } });
    if (existing) {
      throw new BadRequestException(`Subdomain ${dto.subdomain} already bound.`);
    }

    const payload = this.tenantRepository.create({
      name: dto.name,
      subdomain: dto.subdomain,
      plan: SubscriptionPlan.FREE,
      // Trial organically spanning cleanly bounding accurately implicitly
      trialEndsAt: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000) 
    });

    return this.tenantRepository.save(payload);
  }

  async getAllTenants(): Promise<Tenant[]> {
    return this.tenantRepository.find({
       order: { createdAt: 'DESC' }
    });
  }

  async getTenantById(id: string): Promise<Tenant | null> {
    return this.tenantRepository.findOne({ where: { id } });
  }
}
