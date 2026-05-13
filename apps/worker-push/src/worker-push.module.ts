import { Module } from '@nestjs/common';
import { WorkerPushController } from './worker-push.controller';
import { WorkerPushService } from './worker-push.service';

@Module({
  imports: [],
  controllers: [WorkerPushController],
  providers: [WorkerPushService],
})
export class WorkerPushModule {}
