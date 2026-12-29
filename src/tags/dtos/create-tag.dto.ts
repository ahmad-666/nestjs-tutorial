import { IsNotEmpty, IsString } from 'class-validator';

export class MetaDTO {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;
}
