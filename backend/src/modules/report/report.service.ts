import { Injectable, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from '../order/entities/order.entity';
import { Payment, PaymentStatus } from '../order/entities/payment.entity';

@Injectable()
export class ReportService {
  private readonly tenantId: string;

  constructor(
    @InjectRepository(Order) private readonly orderRepository: Repository<Order>,
    @InjectRepository(Payment) private readonly paymentRepository: Repository<Payment>,
    // Safely mapping directly against implicitly protected payload extraction layers
    @Inject(REQUEST) private readonly req: any, 
  ) {
    this.tenantId = this.req.tenantId;
  }

  async getRevenueSummary(startDate: Date, endDate: Date) {
     const query = await this.orderRepository.createQueryBuilder('order')
       .leftJoin('order.payment', 'payment')
       .where('order.tenantId = :tenantId', { tenantId: this.tenantId })
       // Strict reporting inherently assumes both the physical order execution AND payment execution succeeded
       .andWhere('order.status = :orderStatus', { orderStatus: OrderStatus.COMPLETED })
       .andWhere('payment.status = :paymentStatus', { paymentStatus: PaymentStatus.COMPLETED })
       .andWhere('order.createdAt BETWEEN :startDate AND :endDate', { startDate, endDate })
       .select('COALESCE(SUM(payment.amountReceived), 0)', 'totalRevenue') // COALESCE protects from returning null safely
       .addSelect('COUNT(order.id)', 'totalOrders')
       .getRawOne();
       
     return query;
  }
  
  async getRevenueByPaymentMethod(startDate: Date, endDate: Date) {
     const query = await this.paymentRepository.createQueryBuilder('payment')
        .innerJoin('payment.order', 'order')
        .where('payment.tenantId = :tenantId', { tenantId: this.tenantId })
        .andWhere('payment.status = :paymentStatus', { paymentStatus: PaymentStatus.COMPLETED })
        .andWhere('order.status = :orderStatus', { orderStatus: OrderStatus.COMPLETED })
        .andWhere('order.createdAt BETWEEN :startDate AND :endDate', { startDate, endDate })
        .select('payment.method', 'method')
        .addSelect('COALESCE(SUM(payment.amountReceived), 0)', 'revenue')
        .groupBy('payment.method')
        .getRawMany();
        
      return query;
  }
}
