import { Controller, Get } from '@nestjs/common';
import { WorkerPushService } from './worker-push.service';

@Controller()
export class WorkerPushController {
  constructor(private readonly workerPushService: WorkerPushService) {}

  @Get()
  getHello(): string {
    return this.workerPushService.getHello();
  }
}
