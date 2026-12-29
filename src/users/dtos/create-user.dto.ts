import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDTO {
  @ApiProperty({
    default: '',
    description: 'User name',
    example: 'John Doe',
    enum: ['John Doe', 'Jane Doe'],
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(256)
  name: string;

  @ApiPropertyOptional({
    type: Number,
    default: '',
    description: 'User name',
    example: 'John Doe',
    enum: ['John Doe', 'Jane Doe'],
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  age?: number;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  @MaxLength(256)
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]:;"'<>,.?/\\|~`]).+$/,
    {
      message:
        'Password should have at least one number,lower-case,upper-case,special character.',
    },
  )
  password: string;
}
