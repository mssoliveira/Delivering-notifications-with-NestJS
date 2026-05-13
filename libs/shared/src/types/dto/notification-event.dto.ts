import { ChannelTypes } from '@prisma/client';

export class NotificationEventDto {
  eventType!: string;
  channels!: ChannelTypes[];
  payload!: Record<string, unknown>;
  idempotencyKey?: string;
}
