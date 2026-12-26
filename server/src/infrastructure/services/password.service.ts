import { IPasswordService } from "../../services/interfaces/password.service.interface";
import bcrypt from "bcrypt";

export class PasswordService implements IPasswordService {
  hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }
  comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
