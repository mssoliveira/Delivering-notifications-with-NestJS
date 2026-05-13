import { DatabaseModule } from '@app/shared/database/database.module';
import KeyvRedis from '@keyv/redis';
import { CacheModule, CacheModuleAsyncOptions } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './core/events/events.module';

const RedisOptions: CacheModuleAsyncOptions = {
  isGlobal: true,
  useFactory: (configService: ConfigService) => {
    const host = configService.get<string>('REDIS_HOST');
    const user = configService.get<string>('REDIS_USER');
    const port = configService.get<string>('REDIS_PORT');
    const pass = configService.get<string>('REDIS_PASS');
    const tls = configService.get<string>('REDIS_TLS') === 'true';

    const protocol = tls ? 'rediss' : 'redis';
    const auth = pass ? `${user}:${pass}@` : '';
    const url = `${protocol}://${auth}${host}:${port}`;

    return {
      stores: [new KeyvRedis(url)],
      ttl: 3600 * 1000,
    };
  },
  inject: [ConfigService],
};

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CacheModule.registerAsync(RedisOptions),
    DatabaseModule,
    EventsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
