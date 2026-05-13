import { RmqOptions, Transport } from '@nestjs/microservices';
import { ChannelTypes } from '@prisma/client';
import { DLX, EXCHANGE, QUEUE } from '../types/queue-names.const';

const RETRY_TTL_MS = 30_000;
export type RoutingKey = ChannelTypes | 'DEAD';

function queueOptions(routingKey: RoutingKey) {
  return {
    durable: true,
    arguments: {
      'x-dead-letter-exchange': DLX,
      'x-dead-letter-routing-key': routingKey,
      'x-message-ttl': RETRY_TTL_MS,
    },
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
      exchange: EXCHANGE,
      exchangeType: 'direct',
      routingKey,
      noAck: false,
    },
  };
}

export function getRMQClientOptions() {
  return {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL ?? 'amqp://guest:guest@localhost:5672'],
      exchange: EXCHANGE,
      exchangeType: 'direct',
      noAck: false,
    },
  };
}
