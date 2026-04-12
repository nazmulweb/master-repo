import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Order, OrderStatus } from '../order/entities/order.entity';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class KitchenService extends BaseTenantService<Order> {
  constructor(
    @InjectRepository(Order) protected readonly repository: Repository<Order>,
    @Inject(REQUEST) protected readonly req: any,
    private readonly inventoryService: InventoryService
  ) {
    super(repository, req);
  }

  // Aggregate all tickets currently demanding action by kitchen staff
  async getActiveKitchenTickets(): Promise<Order[]> {
    return super.findAll({
      where: { 
        status: In([OrderStatus.PENDING, OrderStatus.PREPARING]) 
      } as any,
      relations: ['items', 'items.menuItem', 'table', 'waiter'],
      order: { createdAt: 'ASC' } // Oldest tickets surface first FIFO
    });
  }

  // Update a specific ticket
  async updateTicketStatus(orderId: string, newStatus: OrderStatus): Promise<Order> {
    const order = await this.repository.findOne({
      where: { id: orderId, tenantId: this.tenantId } as any,
      relations: ['items', 'items.menuItem']
    });

    if (!order) {
      throw new NotFoundException(`Order ${orderId} missing from internal active records.`);
    }

    // Trigger physical extraction bounds upon completion safely
    if (newStatus === OrderStatus.COMPLETED && order.status !== OrderStatus.COMPLETED) {
      await this.inventoryService.depleteStockForOrderItems(order.items);
    }

    order.status = newStatus;
    
    // Automatically inherits contextual tenant bounds natively wrapping all base `.save` executions!
    return this.repository.save(order);
  }
}

