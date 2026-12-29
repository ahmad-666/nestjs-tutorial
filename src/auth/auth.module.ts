import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './providers/auth.service.js';
import { HashingProvider } from './providers/hashing.provider.js';
import { BcryptProvider } from './providers/bcrypt.provider.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/users.entity.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GoogleAuthController } from './google-auth.controller.js';
import { GoogleAuthService } from './providers/google-auth.service.js';

@Module({
  controllers: [AuthController, GoogleAuthController],
  providers: [
    AuthService, //now can use authService from controller
    GoogleAuthService,
    { provide: HashingProvider, useClass: BcryptProvider }, //now we can use hashingProvider
  ],
  imports: [
    TypeOrmModule.forFeature([User]), //now we can use usersRepository
    JwtModule.registerAsync({
      //now we can use jwtService
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('jwt.secret'),
        signOptions: {
          issuer: configService.get('jwt.issuer'),
          audience: configService.get('jwt.audience'),
          expiresIn: configService.get('jwt.ttl'),
        },
      }),
    }),
  ],
  exports: [AuthService],
})
export class AuthModule {}
