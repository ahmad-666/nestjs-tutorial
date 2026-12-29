import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { HashingProvider } from './hashing.provider.js';

@Injectable()
export class BcryptProvider implements HashingProvider {
  public async hashingPassword(password: string) {
    const salt = await bcrypt.genSalt();
    const hashed = await bcrypt.hash(password, salt);
    return hashed;
  }
  public async comparePassword(entryPassword: string, hashedPassword: string) {
    const result = await bcrypt.compare(entryPassword, hashedPassword);
    return result;
  }
}
