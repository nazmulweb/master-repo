import { Entity, Column } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';

@Entity('ingredients')
export class Ingredient extends TenantAwareEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  stockQuantity: number;

  @Column({ type: 'varchar', length: 50 })
  unit: string; // e.g. 'pieces', 'kg', 'ml'
}
