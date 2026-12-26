import { Request, Response } from "express";
import { IAuthService } from "../services/interfaces/auth.service.interface";
import { authMessages } from "../constants/auth.constants";
import { HttpStatus } from "../enum/http-status.enum";
import { AuthRequest } from "../middleware/authenticate.middleware";
import { appConfig } from "../config/config";

export class AuthController {
  constructor(private readonly _authService: IAuthService) {}
  signup = async (req: Request, res: Response): Promise<void> => {
    const result = await this._authService.signup(req.body);
    res
      .status(HttpStatus.CREATED)
      .json({ success: true, message: result.message });
  };
  login = async (req: Request, res: Response): Promise<void> => {
    const result = await this._authService.login(req.body);
    res.cookie("access_token", result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: appConfig.cookie.expireDays * 24 * 60 * 60 * 1000,
    });
    res.status(HttpStatus.OK).json({
      success: true,
      message: authMessages.SUCCESS.LOGIN,
      data: result.user,
    });
  };
  logout = async (_req: Request, res: Response): Promise<void> => {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });
    res
      .status(HttpStatus.OK)
      .json({ success: true, message: authMessages.SUCCESS.LOGOUT });
  };
  currentUser = async (req: AuthRequest, res: Response): Promise<void> => {
    const user = await this._authService.getCurrentUser(req.userId!);
    res.status(HttpStatus.OK).json({
      success: true,
      message: authMessages.SUCCESS.CURRENT_USER,
      data: user,
    });
  };
}
