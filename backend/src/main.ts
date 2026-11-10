import { NestFactory } from '@nestjs/core';
import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { TenantMiddleware } from './core/tenancy/tenant.middleware';
import { PosService } from './modules/pos/pos.service';
import { InventoryService } from './modules/inventory/inventory.service';
import { AiCopilotService } from './modules/ai-copilot/ai-copilot.service';
import { DataLakeService } from './modules/datalake/datalake.service';

@Module({
  imports: [],
  controllers: [],
  providers: [PosService, InventoryService, AiCopilotService, DataLakeService],
  exports: [PosService, InventoryService, AiCopilotService, DataLakeService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TenantMiddleware).forRoutes('*');
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`🚀 WebPos AI Enterprise Backend listening on port ${port}`);
}

if (require.main === module) {
  bootstrap();
}
