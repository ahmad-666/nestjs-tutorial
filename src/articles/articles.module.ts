import { forwardRef, Module } from '@nestjs/common';
import { ArticlesController } from './articles.controller.js';
import { ArticlesService } from './providers/articles.service.js';
import { UsersModule } from '../users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from './articles.entitiry.js';
import { MetaOption } from '../meta-options/meta-options.entity.js';
import { MetaOptionsModule } from '../meta-options/meta-options.module.js';

@Module({
  controllers: [ArticlesController],
  providers: [ArticlesService],
  imports: [
    TypeOrmModule.forFeature([Article, MetaOption]),
    forwardRef(() => UsersModule),
    MetaOptionsModule,
  ],
  exports: [ArticlesService],
})
export class ArticlesModule {}
