import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { TableService } from './table.service';
import { CreateTableDto } from './dto/table.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('tables')
@UseGuards(JwtAuthGuard)
export class TableController {
  constructor(private readonly tableService: TableService) {}

  @Get()
  async getTables() {
    return this.tableService.getTables();
  }

  @Post()
  async createTable(@Body() dto: CreateTableDto) {
    return this.tableService.createTable(dto);
  }
}
