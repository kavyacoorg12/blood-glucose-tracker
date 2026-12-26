import { Request, Response, NextFunction } from "express";
import { authMessages } from "../constants/auth.constants";
import { HttpStatus } from "../enum/http-status.enum";
import { ITokenService } from "../services/interfaces/token.service.interface";

export interface AuthRequest extends Request {
  userId?: string;
}

export const createAuthenticate =
  (tokenService: ITokenService) =>
  (req: AuthRequest, res: Response, next: NextFunction): void => {
    const token: unknown = req.cookies?.access_token;

    if (typeof token !== "string" || token.length === 0) {
      res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: authMessages.ERROR.UNAUTHORIZED,
      });
      return;
    }

    const payload = tokenService.validateAccessToken(token);

    if (!payload) {
      res.status(HttpStatus.UNAUTHORIZED).json({
        success: false,
        message: authMessages.ERROR.UNAUTHORIZED,
      });
      return;
    }

    req.userId = payload.userId;
    next();
  };
