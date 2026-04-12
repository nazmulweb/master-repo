import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuCategory } from './entities/menu-category.entity';
import { MenuItem } from './entities/menu-item.entity';
import { BaseTenantService } from '../../core/services/base-tenant.service';
import { CreateMenuItemDto } from './dto/menu.dto';

@Injectable()
export class MenuCategoryService extends BaseTenantService<MenuCategory> {
  constructor(
    @InjectRepository(MenuCategory) protected readonly repository: Repository<MenuCategory>,
    @Inject(REQUEST) protected readonly req: any,
  ) {
    super(repository, req);
  }

  async getFullMenu(): Promise<MenuCategory[]> {
    return super.findAll({
      relations: ['items'],
      order: { sortOrder: 'ASC' },
    });
  }
}

@Injectable()
export class MenuItemService extends BaseTenantService<MenuItem> {
  constructor(
    @InjectRepository(MenuItem) protected readonly repository: Repository<MenuItem>,
    @Inject(REQUEST) protected readonly req: any,
    private readonly categoryService: MenuCategoryService,
  ) {
    super(repository, req);
  }

  async createItem(dto: CreateMenuItemDto): Promise<MenuItem> {
    
    // Natively decouple missing UUIDs cleanly dynamically creating dependencies over strings elegantly!
    let activeCategoryId = dto.categoryId;
    if (!activeCategoryId && dto.category) {
       let categoryMap = await this.categoryService.findOne({ where: { name: dto.category } as any });
       if (!categoryMap) {
         categoryMap = await this.categoryService.create({ name: dto.category, sortOrder: 0 });
       }
       activeCategoryId = categoryMap.id;
    }

    if (!activeCategoryId) {
       throw new NotFoundException(`A valid Category ID or generic Category string must be provided.`);
    }

    const category = await this.categoryService.findById(activeCategoryId as string);
    if (!category) {
      throw new NotFoundException(`The Category ID specified does not exist in this Restaurant's system.`);
    }
    
    // Discard the generic string natively avoiding rigid TypeORM Relational conflicts inherently
    const sanitizedDto = { ...dto };
    delete sanitizedDto.category;

    // Automatically enforces tenant constraints implicitly upstream
    return super.create({ ...sanitizedDto, categoryId: activeCategoryId as string } as any);
  }
}
