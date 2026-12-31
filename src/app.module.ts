import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { ArticlesModule } from './articles/articles.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagsModule } from './tags/tags.module.js';
import { MetaOptionsModule } from './meta-options/meta-options.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { appConfig } from './config/app.config.js';
import envsValidation from './config/envs.validation.js';
import { AuthModule } from './auth/auth.module.js';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AccessTokenGuard } from './auth/guards/access-token.guard.js';
import { JwtModule } from '@nestjs/jwt';
import { DataResponseInterceptor } from './common/interceptors/data-response.interceptor.js';
import { MailModule } from './mail/mail.module.js';
import { UploadModule } from './upload/upload.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { RedisModule } from './redis/redis.module.js';

const env = process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, //now we can use config service anywhere in our application
      envFilePath: env ? `.env.${env}` : '.env',
      load: [appConfig],
      validationSchema: envsValidation,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        synchronize: configService.get<boolean>('database.synchronize'), //only for development, in production use migrations ... it will change the database structure automatically and you will lose data
        // entities: [User, Tag, MetaOption],
        autoLoadEntities: configService.get<boolean>(
          'database.autoLoadEntities',
        ),
        port: configService.get<number>('database.port'),
        host: configService.get<string>('database.host'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.database'),
      }),
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: `mongodb://${configService.get('mongodb.host')}:${configService.get('mongodb.port')}/${configService.get('mongodb.name')}`, //for local mongo database... mongodb.host can be 'localhost' or '127.0.0.1'
        // uri: `mongodb://${configService.get('mongodb.username')}:${configService.get('mongodb.password')}@${configService.get('mongodb.host')}:${configService.get('mongodb.port')}/${configService.get('mongodb.name')}`, //for production mongo database ... mongodb.host can be ip of host or hostname
      }),
    }),
    UsersModule,
    ArticlesModule,
    TagsModule,
    MetaOptionsModule,
    AuthModule,
    JwtModule,
    MailModule,
    UploadModule,
    RedisModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: AccessTokenGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: DataResponseInterceptor,
    },
  ],
})
export class AppModule {}
