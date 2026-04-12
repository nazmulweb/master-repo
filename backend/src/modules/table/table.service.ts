import { Injectable, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Table } from './entities/table.entity';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { CreateTableDto } from './dto/table.dto';

@Injectable()
export class TableService extends BaseTenantService<Table> {
  constructor(
    @InjectRepository(Table) protected readonly repository: Repository<Table>,
    @Inject(REQUEST) protected readonly req: any,
  ) {
    super(repository, req);
  }

  async getTables(): Promise<Table[]> {
    return super.findAll({ order: { name: 'ASC' } });
  }

  async createTable(dto: CreateTableDto): Promise<Table> {
    return super.create(dto);
  }
}
