import { Injectable } from '@nestjs/common';
import { ChannelTypes } from '@prisma/client';
import { DatabaseService } from '../database.service';

@Injectable()
export class TemplatesRepository {
  constructor(private readonly database: DatabaseService) {}

  async findTemplante(eventType: string, channel: ChannelTypes) {
    const process = await this.database.template.findFirst({
      where: {
        event_type: eventType,
        channel: channel,
      },
    });

    return process;
  }
}
