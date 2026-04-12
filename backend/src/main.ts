import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './core/filters/global-exception.filter';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));
  app.enableCors(); // Standard configurations opening integrations
  
  // Standardize the REST scope targeting frontend React environments tracking uniquely globally
  app.setGlobalPrefix('api/v1');
  
  // Protects the server by guaranteeing the incoming JSON aligns identically to DTO class structures explicitly
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Strips arbitrary fields
    forbidNonWhitelisted: true, // Rejects malicious payloads implicitly 
    transform: true, // Native string->number translations over primitives 
  }));

  // Bind universal error isolation
  app.useGlobalFilters(new GlobalExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
