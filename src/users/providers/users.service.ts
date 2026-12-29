import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from '../users.entity.js';
import { User as User1 } from '../users.schema.js';
import { CreateUserDTO } from '../dtos/create-user.dto.js';
import { ConfigService } from '@nestjs/config';
import { CreateUsersDTO } from '../dtos/create-users.dto.js';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
    @InjectModel(User1.name)
    private readonly userModel: Model<User1>,
  ) {}

  public async createUser(createUserDto: CreateUserDTO) {
    //for mongodb
    const newMongoUser = new this.userModel({
      name: 'custom',
      email: 'test@g.co',
    });
    await newMongoUser.save();

    //for postgresql
    let existedUser = undefined;
    try {
      existedUser = await this.userRepository.findOne({
        where: { email: createUserDto.email },
      });
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at a moment, please try again later.',
        { description: 'Error connecting to database' },
      );
    }
    if (existedUser) {
      throw new ConflictException('User with this email already exists', {
        description: 'duplicated email',
      });
      //       {
      //   "message": "User with this email already exists",
      //   "error": "duplicated email",
      //   "statusCode": 409
      // }
    } else {
      let newUser = this.userRepository.create(createUserDto);
      // newUser.name = "manually change name"
      try {
        newUser = await this.userRepository.save(newUser);
      } catch (error) {
        throw new RequestTimeoutException('Unable to create user');
      }
      return newUser;
    }
  }

  public findAll({ page, pageSize }: { page: number; pageSize: number }) {
    throw new RequestTimeoutException();
    // throw new HttpException('Custom error message', HttpStatus.BAD_REQUEST, {
    //   description: 'Custom error description',
    // });
    //     {
    //   "statusCode": 400,
    //   "message": "Custom error message"
    // }
    //all logic should be inside service not controller and from controller we only call services methods
    return [{ id: 1, name: 'name' }];
  }

  public async findUser(id: number) {
    let user;
    try {
      user = await this.userRepository.findOne({ where: { id } });
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at a moment, please try again later.',
      );
    }
    if (!user) {
      throw new NotFoundException('User with this id does not exist', {
        description: 'User not found',
      });
    }
    return user;
  }

  public async createMultipleUsers(usersDTO: CreateUsersDTO) {
    //input of services,controllers are DTOs
    const newUsers: User[] = []; //type is array of entity(User[])
    const queryRunner = this.dataSource.createQueryRunner();
    try {
      await queryRunner.connect(); //get new connection from pool of connections
      await queryRunner.startTransaction();
    } catch {
      throw new RequestTimeoutException();
    }
    try {
      for (const user of usersDTO.users) {
        const newUser = queryRunner.manager.create(User, user);
        const result = await queryRunner.manager.save(newUser);
        newUsers.push(result);
      }
      await queryRunner.commitTransaction(); //commit all changes made in this transaction to database
    } catch (error) {
      await queryRunner.rollbackTransaction(); //rollback all changes made in this transaction
      throw new ConflictException();
    } finally {
      await queryRunner.release(); //release connection back to pool of connections
    }
    return { users: newUsers };
  }
}
