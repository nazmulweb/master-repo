import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../order/entities/order.entity';
import { Payment } from '../order/entities/payment.entity';
import { ReportService } from './report.service';
import { ReportController } from './report.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Payment])],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
