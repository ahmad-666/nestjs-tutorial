import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDTO } from './create-user.dto.js';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateUserDTO extends PartialType(CreateUserDTO) {
  @IsNotEmpty()
  @IsNumber()
  id: number;
}
