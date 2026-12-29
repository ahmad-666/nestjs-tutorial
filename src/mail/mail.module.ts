import { Global, Module } from '@nestjs/common';
import { MailService } from './mail.service.js';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import path from 'path';
import { EjsAdapter } from '@nestjs-modules/mailer/adapters/ejs.adapter.js';
import { getDirname } from '../utils/get-dirname.js';

const __dirname = getDirname(import.meta.url);

@Global() 
@Module({
  imports: [
    MailerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: configService.get('mail.host'),
          secure: false, //currently we don't SSL connection so we set it to false
          port: configService.get('mail.port'),
          auth: {
            user: configService.get('mail.username'),
            pass: configService.get('mail.password'),
          },
        },
        defaults: {
          from: `SiteName <no-reply@nestjs-test.com>`, //this is purely for showing in UI if gmail,... other mail services , if don't manually set 'from' key anytime we want to send email then this will be shown
        },
        template: {
          dir: path.join(__dirname, 'templates'), //point to templates folder in same directory
          adapter: new EjsAdapter({ inlineCssEnabled: true }),
          options: {
            strict: false, //no 'strict' mode for HTML
          },
        },
      }),
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
