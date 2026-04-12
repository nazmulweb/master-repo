import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';
import { Order } from './order.entity';

export enum PaymentMethod {
  CASH_ON_DELIVERY = 'COD',
  BKASH = 'BKASH',
  CARD = 'CARD',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

@Entity('payments')
export class Payment extends TenantAwareEntity {
  @OneToOne(() => Order, (order: Order) => order.payment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @Column({ type: 'uuid' })
  orderId: string;

  @Column({ type: 'enum', enum: PaymentMethod })
  method: PaymentMethod;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  status: PaymentStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  amountReceived: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  bkashTransactionId: string; // TrxID from bKash callback integration or terminal lookup
}
