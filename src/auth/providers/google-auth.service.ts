import {
  Injectable,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
import { Repository } from 'typeorm';
import { User } from '../../users/users.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { GoogleAuthDTO } from '../dtos/google-auth.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class GoogleAuthService implements OnModuleInit {
  //any class implements 'OnModuleInit' must have a 'onModuleInit' method and when server starts and we initialize this module we execute this 'onModuleInit'
  private oAuthClient: OAuth2Client; //we set its value from 'onModuleInit'
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}
  onModuleInit() {
    const clientId = this.configService.get('oauth.googleClientId');
    const clientSecret = this.configService.get('oauth.googleClientSecret');
    this.oAuthClient = new OAuth2Client(clientId, clientSecret);
  }
  public async findUserByGoogleId(googleId: string) {
    const user = await this.userRepository.findOne({ where: { googleId } });
    return user;
  }
  public async authenticate(googleAuthDto: GoogleAuthDTO) {
    try {
      const ticket = await this.oAuthClient.verifyIdToken({
        idToken: googleAuthDto.token,
      });
      const {
        email,
        sub: googleId,
        given_name: firstName,
        family_name: lastName,
      } = ticket.getPayload() || {};
      if (googleId) {
        let user = await this.findUserByGoogleId(googleId);
        if (!user) {
          //create new user
          const newUser = this.userRepository.create({
            email,
            name: `${firstName} ${lastName}`,
            googleId,
          });
          user = await this.userRepository.save(newUser);
        }
        const { password, ...userPayload } = user;
        const token = await this.jwtService.signAsync(userPayload);
        return {
          token,
          user: userPayload,
        };
      }
      return null;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
