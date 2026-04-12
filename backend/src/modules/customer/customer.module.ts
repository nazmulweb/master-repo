import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';
// We'd typically add a CustomerService and CustomerController identically to other REST Modules here

@Module({
  imports: [TypeOrmModule.forFeature([Customer])],
})
export class CustomerModule {}
