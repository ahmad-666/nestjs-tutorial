import { forwardRef, Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UserService } from './providers/users.service.js';
import { ArticlesModule } from '../articles/articles.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User as User1, UserSchema } from './users.schema.js';

@Module({
  controllers: [UsersController],
  providers: [UserService],
  imports: [
    TypeOrmModule.forFeature([User]),
    forwardRef(() => ArticlesModule),
    MongooseModule.forFeature([{ name: User1.name, schema: UserSchema }]),
  ],
  exports: [UserService],
})
export class UsersModule {}
