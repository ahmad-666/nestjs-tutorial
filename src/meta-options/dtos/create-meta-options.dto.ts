import { IsJSON, IsNotEmpty, IsString } from 'class-validator';

export class CreateMetaOptionDTO {
  @IsJSON()
  @IsNotEmpty()
  value: string; //we can use @IsJson() on string type
}
