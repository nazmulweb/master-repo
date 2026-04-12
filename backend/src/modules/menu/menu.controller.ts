import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { MenuCategoryService, MenuItemService } from './menu.service';
import { CreateMenuCategoryDto, CreateMenuItemDto } from './dto/menu.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('menu')
@UseGuards(JwtAuthGuard) // Protects all routes enforcing both valid Tenant and valid JWT
export class MenuController {
  constructor(
    private readonly categoryService: MenuCategoryService,
    private readonly itemService: MenuItemService,
  ) {}

  @Get('items')
  async getFullMenu() {
    return this.itemService.findAll({ relations: ['category'] });
  }

  @Post('categories')
  async createCategory(@Body() dto: CreateMenuCategoryDto) {
    return this.categoryService.create(dto);
  }

  @Post('items')
  async createItem(@Body() dto: CreateMenuItemDto) {
    return this.itemService.createItem(dto);
  }
}
