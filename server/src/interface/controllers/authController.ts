import { Request, Response } from "express";
import { ILoginUseCase } from "../../application/interface/ILoginUseCase";
import { ISignUpUseCase } from "../../application/interface/ISignupUseCase";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";

export class AuthController {
  constructor(
    private readonly _signupUseCase: ISignUpUseCase,
    private readonly _loginUseCase: ILoginUseCase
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
      maxAge: 15 * 60 * 1000,
    });

    res.status(HttpStatus.OK).json({
      success: true,
      message: authMessages.SUCCESS.LOGIN,
      data: result.user,
    });
  };
}