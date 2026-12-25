import { AppError } from "../../domain/errors/appError";
import { IUserRepository } from "../../domain/repositoryInterface/IUserRepository";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { ISignUpUseCase } from "../interface/ISignupUseCase";
import { ISignupRequest, ISignupResponse } from "../interfaceType/authType";
import { IAuthService } from "../serviceInterface/IAuthService";

export class SignupUseCase implements ISignUpUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _authService: IAuthService,
  ) {}

  async execute(input: ISignupRequest): Promise<ISignupResponse> {
    const existingUser = await this._userRepository.findByEmail(input.email);

    if (existingUser) {
      throw new AppError(
        authMessages.ERROR.EMAIL_ALREADY_REGISTERED,
        HttpStatus.CONFLICT,
      );
    }

    const passwordHash = await this._authService.hashPassword(input.password);

    await this._userRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
    });

    return {
      message: authMessages.SUCCESS.SIGNUP,
    };
  }
}
