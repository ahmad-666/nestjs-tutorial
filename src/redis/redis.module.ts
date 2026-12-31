import { Global, Module } from '@nestjs/common';
import { Redis } from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { RedisService } from './redis.service.js';

@Global()
@Module({
  providers: [
    {
      provide: RedisService,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const redis = new Redis({
          host: configService.get('redis.host'),
          port: configService.get('redis.port'),
          password: configService.get('redis.password'),
        });
        redis.on('connect', () => console.log('redis connected'));
        redis.on('error', (error) => console.error(error));
        return new RedisService(redis);
      },
    },
  ],
  exports: [RedisService],
})
export class RedisModule {}
