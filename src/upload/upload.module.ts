import { Module } from '@nestjs/common';
import { UploadService } from './upload.service.js';
import { UploadController } from './upload.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Upload } from './upload.entity.js';

@Module({
  controllers: [UploadController],
  providers: [UploadService],
  imports: [TypeOrmModule.forFeature([Upload])],
  exports: [],
})
export class UploadModule {}
