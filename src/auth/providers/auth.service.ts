import {
  ConflictException,
  Injectable,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { HashingProvider } from './hashing.provider.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../users/users.entity.js';
import { SignupDTO } from '../dtos/signup.dto.js';
import { SigninDTO } from '../dtos/signin-dto.js';
import { JwtService } from '@nestjs/jwt';
import { Payload } from '../interfaces/auth.interface.js';
import { plainToInstance } from 'class-transformer';
import { MailService } from '../../mail/mail.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly hashingProvider: HashingProvider,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  public async signup(signupDto: SignupDTO) {
    const isUserExisted = await this.userRepository.findOne({
      where: { email: signupDto.email },
    });
    if (isUserExisted)
      throw new ConflictException('User with this email already existed');
    const hashedPassword = await this.hashingProvider.hashingPassword(
      signupDto.password,
    );
    const user = this.userRepository.create({
      ...signupDto,
      password: hashedPassword,
    });
    const newUser = await this.userRepository.save(user);

    try {
      await this.mailService.sendWelcomeEmail(newUser);
    } catch (err) {
      console.log('🚀 ~ AuthService ~ signup ~ err:', err);
      throw new RequestTimeoutException(err);
    }

    return newUser;
  }

  public async signin(signinDto: SigninDTO) {
    const user = await this.userRepository.findOne({
      where: { email: signinDto.email },
    });
    if (!user) throw new UnauthorizedException('email is not valid');
    const isEqual = await this.hashingProvider.comparePassword(
      signinDto.password,
      user.password!,
    );
    if (!isEqual) throw new UnauthorizedException('password not match');
    const { password, ...userPayload } = user;
    const token = await this.jwtService.signAsync<Payload>(userPayload);
    return {
      token,
      user: plainToInstance(User, userPayload), //usePayload will return 'age' field but 'user' will not
    };
  }
}
