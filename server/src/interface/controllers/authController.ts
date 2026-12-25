import { Request, Response } from "express";
import { ILoginUseCase } from "../../application/interface/ILoginUseCase";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { AuthRequest } from "../middleware/authenticateMiddleware";
import { IGetCurrentUserUseCase } from "../../application/interface/IGetCurrentUserUseCase";
import { appConfig } from "../../infrastructure/config/config";
import { ISignUpUseCase } from "../../application/interface/ISignupUseCase";

export class AuthController {
  constructor(
    private readonly _signupUseCase: ISignUpUseCase,
    private readonly _loginUseCase: ILoginUseCase,
    private readonly _getCurrentUserUseCase: IGetCurrentUserUseCase,
  ) {}

  signup = async (req: Request, res: Response): Promise<void> => {
    const result = await this._signupUseCase.execute(req.body);

    res.status(HttpStatus.CREATED).json({
      success: true,
      message: result.message,
    });
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const result = await this._loginUseCase.execute(req.body);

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
  logout = async (req: Request, res: Response): Promise<void> => {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    res.status(HttpStatus.OK).json({
      success: true,
      message: authMessages.SUCCESS.LOGOUT,
    });
  };

  currentUser = async (req: AuthRequest, res: Response): Promise<void> => {
    const user = await this._getCurrentUserUseCase.execute(req.userId!);

    res.status(HttpStatus.OK).json({
      success: true,
      message: authMessages.SUCCESS.CURRENT_USER,
      data: user,
    });
  };
}
