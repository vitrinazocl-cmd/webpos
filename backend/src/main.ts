import { NestFactory } from '@nestjs/core';
import { Module, MiddlewareConsumer, NestModule, ValidationPipe } from '@nestjs/common';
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

  const expressApp = app.getHttpAdapter().getInstance();
  if (typeof expressApp?.disable === 'function') {
    expressApp.disable('x-powered-by');
  }

  app.use((_req: any, res: any, next: () => void) => {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    next();
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Origin not allowed by CORS policy'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`WebPos AI Enterprise Backend listening on port ${port}`);
}

if (require.main === module) {
  bootstrap();
}
