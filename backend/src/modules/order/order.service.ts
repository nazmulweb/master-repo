import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { Payment, PaymentMethod, PaymentStatus } from './entities/payment.entity';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { CreateOrderDto } from './dto/order.dto';
import { MenuItemService } from '../menu/menu.service';

@Injectable()
export class OrderService extends BaseTenantService<Order> {
  constructor(
    @InjectRepository(Order) protected readonly repository: Repository<Order>,
    @InjectRepository(Payment) private readonly paymentRepository: Repository<Payment>,
    @Inject(REQUEST) protected readonly req: any,
    private readonly menuItemService: MenuItemService,
  ) {
    super(repository, req);
  }

  async createOrder(dto: CreateOrderDto): Promise<Order> {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item.');
    }

    // Securely calculate total by querying DB natively over trusting Frontend prices!
    let totalAmount = 0;
    const orderItems: any[] = [];

    for (const itemDto of dto.items) {
      const menuItem = await this.menuItemService.findById(itemDto.menuItemId);
      if (!menuItem || !menuItem.isAvailable) {
        throw new NotFoundException(`Menu item ${itemDto.menuItemId} is currently unvailable.`);
      }

      const lineTotal = Number(menuItem.price) * itemDto.quantity;
      totalAmount += lineTotal;

      orderItems.push({
        menuItemId: menuItem.id,
        quantity: itemDto.quantity,
        unitPrice: menuItem.price, // Stored safely capturing historical pricing changes
        specialInstructions: itemDto.specialInstructions,
        tenantId: this.tenantId, // Enforce tenant isolation structurally across JSON arrays natively
      });
    }

    const paymentStatus = (dto.paymentMethod === PaymentMethod.BKASH && dto.bkashTransactionId) 
                            ? PaymentStatus.COMPLETED 
                            : PaymentStatus.PENDING;

    // Secure assignment pulling JWT contexts automatically mapping waiter
    const waiterId = this.req.user?.id;

    const orderPayload = this.repository.create({
      type: dto.type,
      status: OrderStatus.PENDING,
      tableId: dto.tableId,
      waiterId: waiterId,
      totalAmount,
      items: orderItems,
      tenantId: this.tenantId, // Auto-guarded override explicitly evaluating global contexts
      payment: {
        method: dto.paymentMethod,
        status: paymentStatus,
        amountReceived: paymentStatus === PaymentStatus.COMPLETED ? totalAmount : 0,
        bkashTransactionId: dto.bkashTransactionId,
        tenantId: this.tenantId,
      } as any
    });

    return this.repository.save(orderPayload);
  }

  // Example hook capturing Bkash Server Webhook logic mappings explicitly securely
  async processBkashCallback(orderId: string, bkashTransactionId: string): Promise<Payment> {
    const defaultWhere = { tenantId: this.tenantId, orderId } as any;
    const payment = await this.paymentRepository.findOne({ where: defaultWhere });

    if (!payment) {
      throw new NotFoundException('Payment record not found relative to this order.');
    }

    payment.status = PaymentStatus.COMPLETED;
    payment.bkashTransactionId = bkashTransactionId;
    
    return this.paymentRepository.save(payment);
  }
}
