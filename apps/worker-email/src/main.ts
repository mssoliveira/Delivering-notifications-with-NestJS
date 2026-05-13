import { getRMQWorkerOptions } from '@app/shared/config/rabbitmq';
import { NestFactory } from '@nestjs/core';
import { ChannelTypes } from '@prisma/client';
import { WorkerEmailModule } from './worker-email.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(
    WorkerEmailModule,
    getRMQWorkerOptions(ChannelTypes.EMAIL),
  );
  await app.listen();
}
bootstrap();
