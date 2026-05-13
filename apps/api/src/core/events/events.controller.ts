import { NotificationEventDto } from '@app/shared/types/dto/notification-event.dto';
import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  @HttpCode(202)
  async publish(@Body() dto: NotificationEventDto) {
    const eventId = await this.eventsService.publish(dto);
    return { event_id: eventId };
  }
}
