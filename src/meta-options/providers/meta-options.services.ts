import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MetaOption } from '../meta-options.entity.js';
import { Repository } from 'typeorm';
import { CreateMetaOptionDTO } from '../dtos/create-meta-options.dto.js';

@Injectable()
export class MetaOptionsService {
  constructor(
    @InjectRepository(MetaOption)
    private readonly metaOptionRepository: Repository<MetaOption>,
  ) {}

  public async create(metaOptionDTO: CreateMetaOptionDTO) {
    let newMetaOptions = this.metaOptionRepository.create(metaOptionDTO);
    newMetaOptions = await this.metaOptionRepository.save(newMetaOptions);
    return newMetaOptions;
  }
}
