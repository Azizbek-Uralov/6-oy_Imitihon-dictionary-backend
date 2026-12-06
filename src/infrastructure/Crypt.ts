import { hash, compare } from 'bcrypt';

export class Crypt {
  static async hash(password: string): Promise<string> {
    return hash(password, 7);
  }

  static async compare(password: string, hashedPass: string): Promise<boolean> {
    return compare(password, hashedPass);
  }
}
