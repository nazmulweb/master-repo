import { Entity, Column, ManyToOne, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';
import { Table } from '../../table/entities/table.entity';
import { User } from '../../user/entities/user.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { OrderItem } from './order-item.entity';
import { Payment } from './payment.entity';

export enum OrderStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  READY = 'READY',
  SERVED = 'SERVED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum OrderType {
  DINE_IN = 'DINE_IN',
  TAKEAWAY = 'TAKEAWAY',
  DELIVERY = 'DELIVERY', // Useful alongside COD natively
}

@Entity('orders')
export class Order extends TenantAwareEntity {
  @Column({ type: 'enum', enum: OrderType, default: OrderType.DINE_IN })
  type: OrderType;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus;

  @ManyToOne(() => Table, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'tableId' })
  table: Table;

  @Column({ type: 'uuid', nullable: true })
  tableId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' }) 
  @JoinColumn({ name: 'waiterId' })
  waiter: User;

  @Column({ type: 'uuid', nullable: true })
  waiterId: string;

  @ManyToOne(() => Customer, (customer: Customer) => customer.orders, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  @Column({ type: 'uuid', nullable: true })
  customerId: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalAmount: number;

  @OneToMany(() => OrderItem, (item: OrderItem) => item.order, { cascade: true })
  items: OrderItem[];

  @OneToOne(() => Payment, (payment: Payment) => payment.order, { cascade: true, nullable: true })
  payment: Payment;
}
