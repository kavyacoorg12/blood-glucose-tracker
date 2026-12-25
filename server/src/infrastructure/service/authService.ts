import { IAuthService } from "../../application/serviceInterface/IAuthService";
import bcrypt from "bcrypt";

export class AuthService implements IAuthService{
   hashPassword(password: string): Promise<string> {
     return bcrypt.hash(password,10)
   }
   comparePassword(password: string, hash: string): Promise<boolean> {
     return bcrypt.compare(password,hash)
   }
}