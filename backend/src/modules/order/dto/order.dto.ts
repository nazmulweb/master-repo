import { IsString, IsNotEmpty, IsEnum, IsUUID, IsArray, ValidateNested, IsOptional, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderType } from '../entities/order.entity';
import { PaymentMethod } from '../entities/payment.entity';

export class CreateOrderItemDto {
  @IsUUID()
  @IsNotEmpty()
  menuItemId: string;

  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @IsString()
  @IsOptional()
  specialInstructions?: string;
}

export class CreateOrderDto {
  @IsEnum(OrderType)
  @IsNotEmpty()
  type: OrderType;

  @IsUUID()
  @IsOptional()
  tableId?: string;

  @IsEnum(PaymentMethod)
  @IsNotEmpty()
  paymentMethod: PaymentMethod;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
  
  @IsString()
  @IsOptional()
  bkashTransactionId?: string;
}
