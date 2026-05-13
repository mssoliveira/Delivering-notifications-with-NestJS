import { Injectable } from '@nestjs/common';
import { ChannelTypes, StatusNotification } from '@prisma/client';
import { DatabaseService } from '../database.service';

@Injectable()
export class NotificationsRepository {
  constructor(private readonly database: DatabaseService) {}

  async savedNotifications(
    channels: ChannelTypes[],
    eventType: string,
    payload: any,
  ) {
    const process = await this.database.notification.createManyAndReturn({
      data: channels.map((channel) => ({
        event_type: eventType,
        channel: channel.toUpperCase() as ChannelTypes,
        payload,
      })),
    });

    return process;
  }

  async update(id: string, status: StatusNotification) {
    const process = await this.database.notification.update({
      where: { id },
      data: { status },
    });

    return process;
  }
}
