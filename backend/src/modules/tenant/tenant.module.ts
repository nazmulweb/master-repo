import { Module, MiddlewareConsumer, NestModule, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenant } from './entities/tenant.entity';
import { TenantMiddleware } from './middlewares/tenant.middleware';
import { TenantService } from './tenant.service';
import { TenantController } from './tenant.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Tenant])],
  controllers: [TenantController],
  providers: [TenantMiddleware, TenantService],
  exports: [TypeOrmModule, TenantService],
})
export class TenantModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // We enforce the middleware everywhere, EXCEPT the initial onboarding route!
    consumer
      .apply(TenantMiddleware)
      .exclude(
         { path: 'tenants', method: RequestMethod.POST },
         { path: 'api/v1/tenants', method: RequestMethod.POST },
         { path: 'tenants', method: RequestMethod.GET },
         { path: 'api/v1/tenants', method: RequestMethod.GET },
         { path: 'auth/register-admin', method: RequestMethod.POST },
         { path: 'api/v1/auth/register-admin', method: RequestMethod.POST }
      )
      .forRoutes('*');
  }
}
