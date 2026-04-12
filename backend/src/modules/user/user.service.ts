import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './entities/user.entity';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { REQUEST } from '@nestjs/core';
import { Inject } from '@nestjs/common';
import { TenantRequest } from '../tenant/middlewares/tenant.middleware';

@Injectable()
export class UserService extends BaseTenantService<User> {
  constructor(
    @InjectRepository(User)
    protected readonly userRepository: Repository<User>,
    @Inject(REQUEST) protected readonly req: any,
  ) {
    super(userRepository, req);
  }

  async findByEmail(email: string, overrideTenantId?: string): Promise<User | null> {
    // Determine the exact tenant targeting structure either natively or via override bindings
    const tenantIdTarget = overrideTenantId || this.req.tenantId;
    if (!tenantIdTarget) return null; // Avoid queries globally missing boundaries

    return this.userRepository.findOne({
      where: { email, tenantId: tenantIdTarget } as any, // bypass strict interface matching
      select: ['id', 'email', 'passwordHash', 'role', 'firstName', 'lastName', 'isActive', 'tenantId', 'createdAt', 'updatedAt'], 
    });
  }

  async createUser(data: DeepPartial<User>): Promise<User> {
    const existing = await this.findByEmail(data.email as string, data.tenantId as string);
    if (existing) {
      throw new ConflictException(`User with email '${data.email}' already exists in this organization.`);
    }

    if (data.passwordHash) {
      const salt = await bcrypt.genSalt();
      data.passwordHash = await bcrypt.hash(data.passwordHash, salt);
    }

    // Safely evaluate initial Onboarding contexts entirely independently avoiding native Exception filters seamlessly
    if (!this.req.tenantId && data.tenantId) {
       const userBase = this.userRepository.create(data);
       return this.userRepository.save(userBase);
    }

    return super.create(data);
  }
}
