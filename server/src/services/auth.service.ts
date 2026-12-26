import { AppError } from "../exceptions/app-error";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import { authMessages } from "../constants/auth.constants";
import { HttpStatus } from "../enum/http-status.enum";
import { IAuthService } from "./interfaces/auth.service.interface";
import { IPasswordService } from "./interfaces/password.service.interface";
import { ITokenService } from "./interfaces/token.service.interface";
import {
  ILoginRequest,
  ISignupRequest,
} from "../dtos/requests/auth-request.dto";
import {
  ICurrentUserResponse,
  ILoginResponse,
  ISignupResponse,
} from "../dtos/responses/auth-response.dto";
import { toUserDto } from "../mappers/user.mapper";

export class AuthService implements IAuthService {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _passwordService: IPasswordService,
    private readonly _tokenService: ITokenService,
  ) {}

  async signup(input: ISignupRequest): Promise<ISignupResponse> {
    const existingUser = await this._userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new AppError(
        authMessages.ERROR.EMAIL_ALREADY_REGISTERED,
        HttpStatus.CONFLICT,
      );
    }

    const passwordHash = await this._passwordService.hashPassword(
      input.password,
    );
    await this._userRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
    });
    return { message: authMessages.SUCCESS.SIGNUP };
  }

  async login(input: ILoginRequest): Promise<ILoginResponse> {
    const user = await this._userRepository.findByEmail(input.email);
    if (
      !user ||
      !(await this._passwordService.comparePassword(
        input.password,
        user.passwordHash,
      ))
    ) {
      throw new AppError(
        authMessages.ERROR.INVALID_CREDENTIALS,
        HttpStatus.UNAUTHORIZED,
      );
    }

    return {
      user: toUserDto(user),
      accessToken: this._tokenService.generateAccessToken(
        user.userId,
        user.email,
      ),
    };
  }

  async getCurrentUser(userId: string): Promise<ICurrentUserResponse> {
    const user = await this._userRepository.findById(userId);
    if (!user) {
      throw new AppError(
        authMessages.ERROR.USER_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }
    return { user: toUserDto(user) };
  }
}
