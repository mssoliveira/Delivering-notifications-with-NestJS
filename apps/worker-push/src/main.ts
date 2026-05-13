import { NestFactory } from '@nestjs/core';
import { WorkerPushModule } from './worker-push.module';

async function bootstrap() {
  const app = await NestFactory.create(WorkerPushModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
