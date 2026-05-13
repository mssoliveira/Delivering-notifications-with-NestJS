import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { NotificationEventDto } from '@app/shared/types/dto/notification-event.dto';
import { QUEUE } from '@app/shared/types/queue-names.const';
import { sentryCapture } from '@app/shared/utils/sentry';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { ChannelTypes } from '@prisma/client';
import type { Cache } from 'cache-manager';

@Injectable()
export class EventsService {
  private key_initial: string = 'idempotency';
  private IDEMPOTENCY_TTL = 24 * 60 * 60 * 1000;

  private readonly clientMap: Record<string, ClientProxy>;

  constructor(
    private readonly configService: ConfigService,
    private readonly notificationsRepository: NotificationsRepository,
    private readonly templatesRepository: TemplatesRepository,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    @Inject('RMQ_EMAIL') emailClient: ClientProxy,
    @Inject('RMQ_PUSH') pushClient: ClientProxy,
    @Inject('RMQ_SMS') smsClient: ClientProxy,
  ) {
    this.clientMap = {
      [ChannelTypes.EMAIL]: emailClient,
      [ChannelTypes.PUSH]: pushClient,
      [ChannelTypes.SMS]: smsClient,
    };
  }

  async publish(dto: NotificationEventDto): Promise<string> {
    const { channels, eventType, payload, idempotencyKey } = dto;

    try {
      const keyCache = `${this.key_initial}:${idempotencyKey}`;

      if (idempotencyKey) {
        const existing: any = await this.cacheManager.get(keyCache);
        if (existing) {
          return existing;
        }
      }

      const savedNotifications =
        await this.notificationsRepository.savedNotifications(
          channels,
          eventType,
          payload,
        );
      const firstId = savedNotifications[0].id;

      if (idempotencyKey) {
        await this.cacheManager.set(keyCache, firstId, this.IDEMPOTENCY_TTL);
      }

      for (const channel of channels) {
        const normalizedChannel = channel.toUpperCase() as ChannelTypes;
        const queueName = QUEUE[normalizedChannel as keyof typeof QUEUE];
        const client = this.clientMap[normalizedChannel];

        console.log(
          '[emit] channel:',
          normalizedChannel,
          '| queue:',
          queueName,
          '| client:',
          !!client,
        );

        client
          .emit(queueName, {
            ...dto,
            notificationId: savedNotifications.find(
              (n) => n.channel === normalizedChannel,
            )?.id,
          })
          .subscribe({
            next: () => console.log('sent'),
            error: (err) => console.error('[emit error]', err),
          });
      }

      return firstId;
    } catch (error) {
      console.error('[EventsService] erro silenciado:', error);
      sentryCapture(error, '', '', true);
      return 'error';
    }
  }
}
