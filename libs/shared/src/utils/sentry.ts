import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import * as Sentry from '@sentry/node';

export const sentryCapture = (
  error: any,
  userId: string,
  FUNCTION: string,
  onlySentry: boolean = false,
) => {
  Sentry.withScope((scope) => {
    scope.setTag('function', FUNCTION);
    scope.setUser({
      id: userId,
    });
    scope.setTag('key', userId);
    Sentry.captureException(new BadRequestException(error));
  });

  if (!onlySentry) {
    if (error instanceof NotFoundException) {
      throw error;
    } else if (error instanceof UnauthorizedException) {
      throw error;
    } else {
      throw error;
    }
  }
};
