import { NotificationsRepository } from '@app/shared/database/repository/notifications.service';
import { TemplatesRepository } from '@app/shared/database/repository/templates.service';
import { NotificationEventDto } from '@app/shared/types/dto/notification-event.dto';
import { QUEUE } from '@app/shared/types/queue-names.const';
import { Controller, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { ChannelTypes, StatusNotification } from '@prisma/client';
import * as Handlebars from 'handlebars';
import * as nodemailer from 'nodemailer';

@Controller()
export class WorkerEmailProcessor {
  private readonly logger = new Logger(WorkerEmailProcessor.name);
  private readonly transporter: any;

  constructor(
    private readonly configService: ConfigService,
    private readonly notificationsRepository: NotificationsRepository,
    private readonly templatesRepository: TemplatesRepository,
  ) {
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? 'localhost',
      port: Number(process.env.SMTP_PORT ?? 1025),
      ...(smtpUser && smtpPass
        ? { auth: { user: smtpUser, pass: smtpPass } }
        : {}),
    });
  }

  @EventPattern(QUEUE[ChannelTypes.EMAIL])
  async handle(
    @Payload() data: NotificationEventDto & { notificationId: string },
    @Ctx() ctx: RmqContext,
  ) {
    const channel = ctx.getChannelRef();
    const message = ctx.getMessage();

    try {
      const template = await this.templatesRepository.findTemplante(
        data.eventType,
        'EMAIL',
      );

      if (!template) {
        throw new Error(`Template not found: ${data.eventType}/email`);
      }

      const body = Handlebars.compile(template.body)(data.payload);
      const subject = Handlebars.compile(template.subject ?? '')(data.payload);

      await this.transporter.sendMail({
        from: process.env.SMTP_FROM ?? 'noreply@example.com',
        to: data.payload['to'] as string,
        subject,
        html: body,
      });

      await this.notificationsRepository.update(
        data.notificationId,
        StatusNotification.sent,
      );

      this.logger.log(`[EMAIL] sent: ${data.notificationId}`);
      channel.ack(message);
    } catch (err) {
      this.logger.error(`[EMAIL] failed: ${data.notificationId}`, err);
      channel.nack(message, false, false);
    }
  }
}
