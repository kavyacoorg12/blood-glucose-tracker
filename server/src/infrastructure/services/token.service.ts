import { ITokenService } from "../../services/interfaces/token.service.interface";
import jwt from "jsonwebtoken";
import { appConfig } from "../../config/config";

export class JwtTokenService implements ITokenService {
  constructor() {}
  generateAccessToken(userId: string, email: string): string {
    return jwt.sign({ userId, email }, appConfig.jwt.accessTokenSecret, {
      expiresIn: appConfig.jwt.accessTokenExpireTime,
    });
  }
  validateAccessToken(
    token: string,
  ): { userId: string; email: string; exp: number } | null {
    try {
      const payload = jwt.verify(token, appConfig.jwt.accessTokenSecret);
      if (
        typeof payload !== "object" ||
        payload === null ||
        typeof payload.userId !== "string" ||
        typeof payload.email !== "string" ||
        typeof payload.exp !== "number"
      ) {
        return null;
      }

      return {
        userId: payload.userId,
        email: payload.email,
        exp: payload.exp,
      };
    } catch {
      return null;
    }
  }
}
