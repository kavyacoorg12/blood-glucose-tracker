import { Request, Response, NextFunction } from "express";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { JwtTokenService } from "../../infrastructure/service/tokenService";

const tokenService = new JwtTokenService();

export interface AuthRequest extends Request {
  userId?: string;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const token = req.cookies?.access_token;

  if (!token) {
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