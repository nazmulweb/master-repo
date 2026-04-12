import { Entity, Column } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN', // Extends standard system logic bypassing tenant isolation globally seamlessly
  ADMIN = 'ADMIN',     // Restaurant owner/manager
  MANAGER = 'MANAGER', // Shift manager
  CASHIER = 'CASHIER', // Frontend POS staff
  WAITER = 'WAITER',   // Table service staff
  KITCHEN = 'KITCHEN', // Kitchen display staff
}

@Entity('users')
export class User extends TenantAwareEntity {
  @Column({ type: 'varchar', length: 255 })
  firstName: string;

  @Column({ type: 'varchar', length: 255 })
  lastName: string;

  @Column({ type: 'varchar', unique: true, length: 255 })
  email: string;

  @Column({ type: 'varchar', select: false }) // select: false ensures standard queries don't leak passwords natively
  passwordHash: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.WAITER,
  })
  role: UserRole;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;
}
