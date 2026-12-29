export abstract class HashingProvider {
  abstract hashingPassword(password: string): Promise<string>;
  abstract comparePassword(
    entryPassword: string,
    hashedPassword: string,
  ): Promise<boolean>;
}
