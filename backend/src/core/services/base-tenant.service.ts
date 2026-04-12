import { Injectable, Inject, Scope, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Repository, DeepPartial, FindManyOptions, FindOneOptions, FindOptionsWhere } from 'typeorm';


/**
 * A Base Service utilizing Scope.REQUEST.
 * Warning: Injecting REQUEST makes the service Request-scoped, 
 * meaning a new instance of the service (and its dependents) is built per request.
 * Useful for easy context access, but can have slight performance implications under extreme load.
 */
@Injectable({ scope: Scope.REQUEST })
export abstract class BaseTenantService<T extends { id: string | number; tenantId: string }> {
  constructor(
    protected readonly repository: Repository<T>,
    @Inject(REQUEST) protected readonly request: any,
  ) {}

  /**
   * Retrieves the current tenant's ID strictly from the context pipeline.
   */
  protected get tenantId(): string {
    const tenantId = this.request?.tenantId;
    if (!tenantId) {
      throw new Error('Tenant context failed to initialize within the BaseTenantService.');
    }
    return tenantId;
  }

  private applyTenantFilter<O extends FindManyOptions<T> | FindOneOptions<T>>(options?: O): O {
    const defaultWhere = { tenantId: this.tenantId } as any;
    
    if (!options) {
      return { where: defaultWhere } as unknown as O;
    }

    return {
      ...options,
      where: options.where 
        ? { ...options.where, ...defaultWhere } 
        : defaultWhere,
    } as O;
  }

  async findAll(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find(this.applyTenantFilter(options));
  }

  async findOne(options: FindOneOptions<T>): Promise<T | null> {
    return this.repository.findOne(this.applyTenantFilter(options));
  }

  async findOneOrFail(options: FindOneOptions<T>): Promise<T> {
    const result = await this.findOne(options);
    if (!result) {
      throw new NotFoundException(`Resource not found for tenant: ${this.tenantId}`);
    }
    return result;
  }

  async findById(id: string): Promise<T | null> {
    const where = { id, tenantId: this.tenantId } as any;
    return this.repository.findOne({ where });
  }

  async create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create({
      ...data,
      tenantId: this.tenantId, // Ensure tenant override
    } as any);
    return this.repository.save(entity) as unknown as Promise<T>;
  }

  async update(id: string, data: DeepPartial<T>): Promise<T> {
    const existing = await this.findById(id);
    
    if (!existing) {
      throw new NotFoundException(`Could not execute update. Resource not found.`);
    }

    // Never override tenantId arbitrarily 
    const finalData = { ...data };
    delete (finalData as any).tenantId;

    const merged = this.repository.merge(existing, finalData);
    return this.repository.save(merged);
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new NotFoundException(`Could not execute delete. Resource not found.`);
    }
    
    const result = await this.repository.softDelete({ id, tenantId: this.tenantId } as any);
    return (result.affected ?? 0) > 0;
  }
}
