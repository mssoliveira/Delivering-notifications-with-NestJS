import { DatabaseModule } from '@app/shared';
import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WorkerSmsProcessor } from './worker-sms.processor';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule],
  controllers: [WorkerSmsProcessor],
  providers: [TemplatesRepository, NotificationsRepository],
})
export class WorkerSmsModule {}
