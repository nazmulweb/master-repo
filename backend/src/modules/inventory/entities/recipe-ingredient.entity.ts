import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantAwareEntity } from '../../../database/tenant-aware.entity';
import { MenuItem } from '../../menu/entities/menu-item.entity';
import { Ingredient } from './ingredient.entity';

@Entity('recipe_ingredients')
export class RecipeIngredient extends TenantAwareEntity {
  @ManyToOne(() => MenuItem, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'menuItemId' })
  menuItem: MenuItem;

  @Column({ type: 'uuid' })
  menuItemId: string;

  @ManyToOne(() => Ingredient, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'ingredientId' })
  ingredient: Ingredient;

  @Column({ type: 'uuid' })
  ingredientId: string;

  // The amount of ingredient needed to make 1 unit of the MenuItem
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  quantityRequired: number;
}
