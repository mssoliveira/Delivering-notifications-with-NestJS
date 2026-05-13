import { NestFactory } from '@nestjs/core';
import * as Sentry from '@sentry/nestjs';
import { nodeProfilingIntegration } from '@sentry/profiling-node';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // SENTRY CONFIG
  Sentry.init({
    dsn: process.env.SENTRY_URL ?? '',
    integrations: [nodeProfilingIntegration()],
    environment: process.env.ENV,
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0,
  });

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
