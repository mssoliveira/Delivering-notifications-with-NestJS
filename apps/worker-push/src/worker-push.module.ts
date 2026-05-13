import { DatabaseModule } from '@app/shared';
import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WorkerPushProcessor } from './worker-push.processor';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule],
  controllers: [WorkerPushProcessor],
  providers: [TemplatesRepository, NotificationsRepository],
})
export class WorkerPushModule {}
