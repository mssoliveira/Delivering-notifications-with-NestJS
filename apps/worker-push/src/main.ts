import { getRMQWorkerOptions } from '@app/shared/config/rabbitmq';
import { NestFactory } from '@nestjs/core';
import { ChannelTypes } from '@prisma/client';
import { WorkerPushModule } from './worker-push.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(
    WorkerPushModule,
    getRMQWorkerOptions(ChannelTypes.PUSH),
  );
  await app.listen();
}
bootstrap();
