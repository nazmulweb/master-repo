import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async createOrder(@Body() dto: CreateOrderDto) {
    return this.orderService.createOrder(dto);
  }

  @Post(':id/bkash-webhook')
  async handleBkashCallback(
    @Param('id') orderId: string, 
    @Body('bkashTransactionId') trxId: string
  ) {
    return this.orderService.processBkashCallback(orderId, trxId);
  }
}
