import { NestFactory } from '@nestjs/core';
import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { TenantMiddleware } from './core/tenancy/tenant.middleware';
import { DatabaseService } from './core/database/database.service';
import { PosService } from './modules/pos/pos.service';
import { InventoryService } from './modules/inventory/inventory.service';
import { AiCopilotService } from './modules/ai-copilot/ai-copilot.service';
import { DataLakeService } from './modules/datalake/datalake.service';
import { ApiController } from './modules/api/api.controller';

@Module({
  imports: [],
  controllers: [ApiController],
  providers: [DatabaseService, PosService, InventoryService, AiCopilotService, DataLakeService],
  exports: [DatabaseService, PosService, InventoryService, AiCopilotService, DataLakeService],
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
