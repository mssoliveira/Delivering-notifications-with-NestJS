import { RmqOptions, Transport } from '@nestjs/microservices';
import { AmqplibQueueOptions } from '@nestjs/microservices/external/rmq-url.interface';
import { ChannelTypes } from '@prisma/client';
import { QUEUE } from '../types/queue-names.const';

const RETRY_TTL_MS = 30_000;
export type RoutingKey = ChannelTypes | 'DEAD';

function queueOptions(routingKey: RoutingKey): AmqplibQueueOptions | undefined {
  return {
    durable: true,
    passive: true,
  };
}

export function getRMQWorkerOptions(routingKey: RoutingKey): RmqOptions {
  const queueName = QUEUE[routingKey.toUpperCase() as keyof typeof QUEUE];
  return {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? 'amqp://guest:guest@localhost:5672'],
      queue: queueName,
      queueOptions: queueOptions(routingKey),
      routingKey,
      noAck: false,
    },
  };
}

export function getRMQClientOptions(routingKey: RoutingKey): RmqOptions {
  const queueName = QUEUE[routingKey.toUpperCase() as keyof typeof QUEUE];
  return {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? 'amqp://guest:guest@localhost:5672'],
      queue: queueName,
      queueOptions: queueOptions(routingKey),
      noAck: true,
    },
  };
}
