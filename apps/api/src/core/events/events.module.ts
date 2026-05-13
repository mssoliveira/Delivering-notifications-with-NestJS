import { getRMQClientOptions } from '@app/shared/config/rabbitmq';
import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { ChannelTypes } from '@prisma/client';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RMQ_EMAIL',
        ...getRMQClientOptions(ChannelTypes.EMAIL),
      },
      {
        name: 'RMQ_PUSH',
        ...getRMQClientOptions(ChannelTypes.PUSH),
      },
      {
        name: 'RMQ_SMS',
        ...getRMQClientOptions(ChannelTypes.SMS),
      },
    ]),
  ],
  controllers: [EventsController],
  providers: [EventsService, TemplatesRepository, NotificationsRepository],
})
export class EventsModule {}
