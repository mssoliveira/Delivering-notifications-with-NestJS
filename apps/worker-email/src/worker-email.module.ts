import { DatabaseModule } from '@app/shared';
import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WorkerEmailProcessor } from './worker-email.processor';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule],
  controllers: [WorkerEmailProcessor],
  providers: [TemplatesRepository, NotificationsRepository],
})
export class WorkerEmailModule {}
