import { Injectable, Inject, Logger } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { Ingredient } from './entities/ingredient.entity';
import { RecipeIngredient } from './entities/recipe-ingredient.entity';
import { OrderItem } from '../order/entities/order-item.entity';

@Injectable()
export class InventoryService extends BaseTenantService<Ingredient> {
  private readonly logger = new Logger(InventoryService.name);

  constructor(
    @InjectRepository(Ingredient) protected readonly repository: Repository<Ingredient>,
    @InjectRepository(RecipeIngredient) private readonly recipeRepo: Repository<RecipeIngredient>,
    @Inject(REQUEST) protected readonly req: any,
  ) {
    super(repository, req);
  }

  // Natively subtract active warehouse supplies mathematically over order integrations dynamically!
  async depleteStockForOrderItems(orderItems: OrderItem[]): Promise<void> {
    const tenantId = this.tenantId;
    
    for (const item of orderItems) {
      // Find all recipes linked to this Menu Item organically isolating constraints
      const recipes = await this.recipeRepo.find({
        where: { menuItemId: item.menuItem.id, tenantId },
        relations: ['ingredient'] 
      });

      for (const recipe of recipes) {
         const requiredTotal = recipe.quantityRequired * item.quantity;
         
         // Dynamically drop integers natively bypassing heavy DB overwrites sequentially safely
         await this.repository.decrement(
            { id: recipe.ingredientId, tenantId },
            'stockQuantity',
            requiredTotal
         );
         
         const latest = await this.repository.findOne({ where: { id: recipe.ingredientId }});
         if (latest && latest.stockQuantity < 10) {
            this.logger.warn(`CRITICAL: Stock for ${latest.name} is running exceptionally low (${latest.stockQuantity} ${latest.unit}s remaining!). Triggering Refill Notification bounds.`);
         }
      }
    }
  }
}
