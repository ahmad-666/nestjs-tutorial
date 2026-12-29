import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { AuthService } from './providers/auth.service.js';

import { SignupDTO } from './dtos/signup.dto.js';
import { SigninDTO } from './dtos/signin-dto.js';
import { Auth } from './decorators/auth.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @Auth(false)
  public async signup(@Body() signupDto: SignupDTO) {
    const response = await this.authService.signup(signupDto);
    return response;
  }

  @Post('signin')
  @Auth(false)
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(ClassSerializerInterceptor)
  public async signin(@Body() signinDto: SigninDTO) {
    const response = await this.authService.signin(signinDto);
    return response;
  }
}
