import { Test, TestingModule } from '@nestjs/testing';
import { WorkerPushController } from './worker-push.controller';
import { WorkerPushService } from './worker-push.service';

describe('WorkerPushController', () => {
  let workerPushController: WorkerPushController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [WorkerPushController],
      providers: [WorkerPushService],
    }).compile();

    workerPushController = app.get<WorkerPushController>(WorkerPushController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(workerPushController.getHello()).toBe('Hello World!');
    });
  });
});
