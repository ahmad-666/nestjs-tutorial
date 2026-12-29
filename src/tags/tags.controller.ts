import { Controller, Get, Req, SetMetadata, UseGuards } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Tag } from './tags.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { AccessTokenGuard } from '../auth/guards/access-token.guard.js';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { type Request } from 'express';
import { ActiveUser } from '../auth/decorators/active-user.decorator.js';
import { type Payload } from '../auth/interfaces/auth.interface.js';

@Controller('tags')
export class TagsController {
  constructor(
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  public getTags(
    @ActiveUser() user: Payload,
    @ActiveUser('age') userAge: number,
  ) {
    return [];
  }
}
