import { IsNotEmpty, IsString } from 'class-validator';

export class GoogleAuthDTO {
  @IsNotEmpty()
  @IsString()
  token: string; //from front-end we should send google token for google oauth ... its still a jwt token that will generated from google oauth on client and we should pass it to server
}
