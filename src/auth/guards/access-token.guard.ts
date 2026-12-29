import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { type Request } from 'express';
import { JwtService } from '@nestjs/jwt';
import { Payload } from '../interfaces/auth.interface.js';
import { REQ_USER_KEY } from '../constants/auth.constants.js';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Auth } from '../decorators/auth.decorator.js';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const needAuth = this.reflector.get(Auth, context.getHandler());
    if (typeof needAuth === 'boolean' && needAuth === false) return true;
    const request = context.switchToHttp().getRequest() as Request;
    const [_, token] = request.headers.authorization?.split(' ') || [];
    if (!token) throw new UnauthorizedException();
    try {
      const payload = await this.jwtService.verifyAsync<Payload>(token, {
        secret: this.configService.get('jwt.secret'),
        issuer: this.configService.get('jwt.issuer'),
        audience: this.configService.get('jwt.audience'),
      });
      request[REQ_USER_KEY] = payload;
    } catch {
      throw new UnauthorizedException();
    }
    return true;
  }
}
