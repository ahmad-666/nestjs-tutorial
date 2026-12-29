import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Upload } from './upload.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UploadService {
  constructor(
    @InjectRepository(Upload)
    private readonly uploadRepository: Repository<Upload>,
  ) {}

  public async uploadFile(file: Express.Multer.File) {
    const newUpload = this.uploadRepository.create({
      name: file.filename,
      path: file.path,
      mime: file.mimetype,
    });
    const upload = await this.uploadRepository.save(newUpload);
    return upload;
  }
}
