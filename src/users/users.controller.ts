import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Patch,
  ParseIntPipe,
  DefaultValuePipe,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { CreateUserDTO } from './dtos/create-user.dto.js';
import { UpdateUserDTO } from './dtos/update-user.dto.js';
import { UserService } from './providers/users.service.js';
import { ArticlesService } from '../articles/providers/articles.service.js';
import {
  ApiOperation,
  ApiParam,
  ApiPropertyOptional,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UserService,
    @Inject(forwardRef(() => ArticlesService))
    private readonly articlesService: ArticlesService,
  ) {}

  @Post()
  public async createUser(@Body() createUserDTO: CreateUserDTO) {
    const user = await this.userService.createUser(createUserDTO);
    return user;
  }

  @Get()
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page filter',
  })
  public getUsers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(10), ParseIntPipe) pageSize: number,
  ) {
    const users = this.userService.findAll({ page, pageSize });
    return users;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get users by id' })
  @ApiParam({
    name: 'id',
    required: true,
    type: Number,
    description: 'User ID',
  })
  public getUser(@Param('id', ParseIntPipe) id: number) {
    const user = this.userService.findUser(id);
    return user;
  }

  @Get('authors')
  public getAuthorUsers() {
    return 'author users';
  }

  @Patch()
  public updateUser(@Body() updateUserDto: UpdateUserDTO) {
    return 'update user';
  }
}
