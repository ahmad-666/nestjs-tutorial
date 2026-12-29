import { Body, Controller, Post } from '@nestjs/common';
import { Repository } from 'typeorm';
import { MetaOption } from './meta-options.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { MetaOptionsService } from './providers/meta-options.services.js';
import { CreateMetaOptionDTO } from './dtos/create-meta-options.dto.js';

@Controller('meta-options')
export class MetaOptionsController {
  constructor(private readonly metaOptionsService: MetaOptionsService) {}

  @Post()
  public async create(@Body() createMetaOptionDTO: CreateMetaOptionDTO) {
    const metaOption =
      await this.metaOptionsService.create(createMetaOptionDTO);
    return metaOption;
  }
}
