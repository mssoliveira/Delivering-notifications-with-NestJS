import { getRMQWorkerOptions } from '@app/shared/config/rabbitmq';
import { NestFactory } from '@nestjs/core';
import { ChannelTypes } from '@prisma/client';
import { WorkerSmsModule } from './worker-sms.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(
    WorkerSmsModule,
    getRMQWorkerOptions(ChannelTypes.SMS),
  );
  await app.listen();
}
bootstrap();
