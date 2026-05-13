import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { NotificationEventDto } from '@app/shared/types/dto/notification-event.dto';
import { QUEUE } from '@app/shared/types/queue-names.const';
import { Controller, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { ChannelTypes, StatusNotification } from '@prisma/client';

@Controller()
export class WorkerPushProcessor {
  private readonly logger = new Logger(WorkerPushProcessor.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly notificationsRepository: NotificationsRepository,
    private readonly templatesRepository: TemplatesRepository,
  ) {}

  @EventPattern(QUEUE[ChannelTypes.PUSH])
  async handle(
    @Payload() data: NotificationEventDto & { notificationId: string },
    @Ctx() ctx: RmqContext,
  ) {
    const channel = ctx.getChannelRef();
    const message = ctx.getMessage();

    try {
      await this.notificationsRepository.update(
        data.notificationId,
        StatusNotification.sent,
      );

      this.logger.log(`[PUSH] sent: ${data.notificationId}`);
      channel.ack(message);
    } catch (err) {
      this.logger.error(`[PUSH] failed: ${data.notificationId}`, err);
      channel.nack(message, false, false);
    }
  }
}
