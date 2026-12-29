import { type Express } from 'express';
import { diskStorage, type Multer } from 'multer'; //we must import it to able to use "Express.Multer"
import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { UploadService } from './upload.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
import path from 'path';
import { Auth } from '../auth/decorators/auth.decorator.js';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  @Auth(false)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: path.join(process.cwd(), 'public', 'articles'),
        filename: (req, file, callback) => {
          const { name, ext } = path.parse(file.originalname);
          if (!name || !ext)
            return callback(new BadRequestException('invalid filename'), '');
          callback(null, `${crypto.randomUUID()}-${name}${ext}`);
        },
      }),
      limits: {
        fileSize: 1 * 1024 * 1024, //1mb
      },
      fileFilter: (req, file, callback) => {
        const ALLOW_EXTENSIONS = ['.png', '.jpeg', '.jpg'];
        const extension = path.extname(file.originalname).toLowerCase();
        if (!ALLOW_EXTENSIONS.includes(extension))
          return callback(
            new BadRequestException('file extension is invalid'),
            false,
          );
        callback(null, true);
      },
    }),
  )
  public async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('file is required');
    const { filename, path } = file;
    await this.uploadService.uploadFile(file);
    return {
      filename,
      path,
      altPath: `http://localhost:3000/articles/${filename}`,
    };
  }
}
