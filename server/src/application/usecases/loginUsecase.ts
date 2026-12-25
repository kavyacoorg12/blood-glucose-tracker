import { AppError } from "../../domain/errors/appError";
import { IUserRepository } from "../../domain/repositoryInterface/IUserRepository";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { toLoginOutputDto } from "../mapper/authMapper";
import { ILoginUseCase } from "../interface/ILoginUseCase";
import { ILoginRequest, ILoginResponse } from "../interfaceType/authType";
import { IAuthService } from "../serviceInterface/IAuthService";
import { ITokenService } from "../serviceInterface/ITokenService";

export class LoginUseCase implements ILoginUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _authService: IAuthService,
    private readonly _tokenService: ITokenService,
  ) {}

  async execute(input: ILoginRequest): Promise<ILoginResponse> {
    const user = await this._userRepository.findByEmail(input.email);

    if (!user) {
      throw new AppError(
        authMessages.ERROR.INVALID_CREDENTIALS,
        HttpStatus.UNAUTHORIZED,
      );
    }

    const isPasswordValid = await this._authService.comparePassword(
      input.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new AppError(
        authMessages.ERROR.INVALID_CREDENTIALS,
        HttpStatus.UNAUTHORIZED,
      );
    }
    const accessToken = this._tokenService.generateAccessToken(
      user.userId,
      user.email,
    );

    return {
      user: toLoginOutputDto(user),
      accessToken
    };
  }
}
