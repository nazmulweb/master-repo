import { Entity, Column, OneToMany } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';
import { Order } from '../../order/entities/order.entity';

@Entity('customers')
export class Customer extends TenantAwareEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phoneNumber: string;

  @Column({ type: 'text', nullable: true })
  deliveryAddress: string;

  @OneToMany(() => Order, (order: Order) => order.customer)
  orders: Order[];
}
