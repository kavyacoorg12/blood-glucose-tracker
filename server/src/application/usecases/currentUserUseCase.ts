import { AppError } from "../../domain/errors/appError";
import { IUserRepository } from "../../domain/repositoryInterface/IUserRepository";
import { authMessages } from "../../shared/constant/authMessage";
import { HttpStatus } from "../../shared/enum/httpStatus";
import { IGetCurrentUserUseCase } from "../interface/IGetCurrentUserUseCase";
import { ICurrentUserResponse } from "../interfaceType/userType";
import { toCurrentUserOutputDto } from "../mapper/userMapper";

export class GetCurrentUserUseCase implements IGetCurrentUserUseCase {
  constructor(private readonly _userRepository: IUserRepository) {}

  async execute(userId: string): Promise<ICurrentUserResponse> {
    const user = await this._userRepository.findById(userId);

    if (!user) {
      throw new AppError(
        authMessages.ERROR.USER_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    return { user: toCurrentUserOutputDto(user) };
  }
}
