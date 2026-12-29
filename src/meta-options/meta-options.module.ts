import { Module } from '@nestjs/common';
import { MetaOption } from './meta-options.entity.js';
import { MetaOptionsController } from './meta-opttions.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetaOptionsService } from './providers/meta-options.services.js';

@Module({
  imports: [TypeOrmModule.forFeature([MetaOption])],
  controllers: [MetaOptionsController],
  providers: [MetaOptionsService],
  exports: [MetaOptionsService],
})
export class MetaOptionsModule {}
