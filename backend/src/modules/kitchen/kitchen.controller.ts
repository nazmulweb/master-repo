import { Controller, Get, Param, Patch, Body, UseGuards } from '@nestjs/common';
import { KitchenService } from './kitchen.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrderStatus } from '../order/entities/order.entity';

// Optional: You could additionally create a @Roles(UserRole.KITCHEN) guard to completely limit access explicitly!
@Controller('kitchen')
@UseGuards(JwtAuthGuard)
export class KitchenController {
  constructor(private readonly kitchenService: KitchenService) {}

  @Get('tickets')
  async getTickets() {
    return this.kitchenService.getActiveKitchenTickets();
  }

  @Patch('tickets/:id/status')
  async updateTicketStatus(
    @Param('id') id: string,
    @Body('status') status: OrderStatus
  ) {
    return this.kitchenService.updateTicketStatus(id, status);
  }
}
