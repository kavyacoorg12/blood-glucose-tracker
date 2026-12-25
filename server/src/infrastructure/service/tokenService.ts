import { ITokenService } from "../../application/serviceInterface/ITokenService";
import jwt from "jsonwebtoken";
import { appConfig } from "../config/config";

export class JwtTokenService implements ITokenService {
  constructor() {}
  generateAccessToken(userId: string, email: string): string {
    return jwt.sign({ userId, email }, appConfig.jwt.accessTokenSecret, {
      expiresIn: appConfig.jwt.accessTokenExpireTime * 60,
    });
  }
  validateAccessToken(
    token: string,
  ): { userId: string; email: string; exp: number } | null {
    return jwt.verify(token, appConfig.jwt.accessTokenSecret) as {
      userId: string;
      email: string;
      exp: number;
    };
  }
}
