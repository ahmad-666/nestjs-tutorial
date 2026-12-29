import { Body, Controller, Post } from '@nestjs/common';
import { GoogleAuthService } from './providers/google-auth.service.js';
import { GoogleAuthDTO } from './dtos/google-auth.dto.js';
import { Auth } from './decorators/auth.decorator.js';

@Controller('auth/google-auth')
export class GoogleAuthController {
  constructor(private readonly googleAuthService: GoogleAuthService) {}

  @Post()
  @Auth(false)
  public async authenticate(@Body() googleAuthDto: GoogleAuthDTO) {
    const response = await this.googleAuthService.authenticate(googleAuthDto);
    return response;
  }
}
