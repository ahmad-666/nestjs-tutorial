import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService implements OnApplicationShutdown {
  constructor(private readonly redis: Redis) {}
  public async onApplicationShutdown(signal?: string) {
    await this.redis.quit();
  }
  public async set(key: string, value: number | string, ttl?: number) {
    if (ttl) await this.redis.set(key, value, 'EX', ttl);
    else await this.redis.set(key, value);
  }
  public async setJSON<T>(key: string, value: T, ttl?: number) {
    if (ttl) await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    else await this.redis.set(key, JSON.stringify(value));
  }
  public async get(key: string) {
    const val = await this.redis.get(key);
    return val;
  }
  public async getJSON<T>(key: string) {
    const val = await this.redis.get(key);
    if (val) return JSON.parse(val) as T;
    return null;
  }
  public async del(key: string) {
    await this.redis.del(key);
  }
}
