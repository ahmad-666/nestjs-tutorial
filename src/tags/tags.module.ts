import { Module } from '@nestjs/common';
import { Tag } from './tags.entity.js';
import { TagsController } from './tags.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from '../auth/auth.module.js';
import { MetaOptionsModule } from '../meta-options/meta-options.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Tag]), JwtModule],
  controllers: [TagsController],
  providers: [],
})
export class TagsModule {}
