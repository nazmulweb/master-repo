import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../order/entities/order.entity';
import { KitchenService } from './kitchen.service';
import { KitchenController } from './kitchen.controller';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order]),
    InventoryModule
  ],
  controllers: [KitchenController],
  providers: [KitchenService],
})
export class KitchenModule {}
