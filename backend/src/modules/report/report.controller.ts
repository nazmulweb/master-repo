import { Controller, Get, Query, UseGuards, BadRequestException } from '@nestjs/common';
import { ReportService } from './report.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('reports')
@UseGuards(JwtAuthGuard) // Blanket standard protecting explicitly via valid multi-tenant bounds
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get('revenue/summary')
  async getRevenueSummary(@Query('startDate') start: string, @Query('endDate') end: string) {
    if (!start || !end) {
      throw new BadRequestException('startDate and endDate query parameters are rigidly required for accurate financial mapping.');
    }
    // Simple naive JS parse conversion automatically binding strictly formatted generic timestamps safely (e.g 2026-04-10)
    return this.reportService.getRevenueSummary(new Date(start), new Date(end)); 
  }

  @Get('revenue/methods')
  async getRevenueByPaymentMethod(@Query('startDate') start: string, @Query('endDate') end: string) {
    if (!start || !end) {
      throw new BadRequestException('startDate and endDate query parameters are rigidly required.');
    }
    return this.reportService.getRevenueByPaymentMethod(new Date(start), new Date(end));
  }
}
