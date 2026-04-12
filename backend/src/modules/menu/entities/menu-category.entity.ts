import { Entity, Column, OneToMany } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';
import { MenuItem } from './menu-item.entity';

@Entity('menu_categories')
export class MenuCategory extends TenantAwareEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int', default: 0 })
  sortOrder: number;

  @OneToMany(() => MenuItem, (item: MenuItem) => item.category, { cascade: true })
  items: MenuItem[];
}
