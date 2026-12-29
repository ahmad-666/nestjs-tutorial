import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { User } from '../users/users.entity.js';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  public async sendWelcomeEmail(user: User) {
    await this.mailerService.sendMail({
      to: user.email,
      from: 'Onboarding Team - Sitename <noreply@nestjs-test.com>', //this is purely for showing in UI if gmail,... other mail services
      subject: 'Welcome',
      template: './welcome.ejs',
      context: {
        //this is dynamic data that we pass to our .ejs file
        name: user.name,
        email: user.email,
        redirectURL: 'http://ourFrontEndUrl.com',
      },
    });
  }
}
