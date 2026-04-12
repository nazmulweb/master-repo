import { Entity, Column } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';

@Entity('tables')
export class Table extends TenantAwareEntity {
  @Column({ type: 'varchar', length: 50 })
  name: string; // e.g. "Table 1" or "Patio 3"

  @Column({ type: 'int', default: 4 })
  capacity: number; // Max seating capacity
}
