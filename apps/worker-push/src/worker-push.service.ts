import { Injectable } from '@nestjs/common';

@Injectable()
export class WorkerPushService {
  getHello(): string {
    return 'Hello World!';
  }
}
