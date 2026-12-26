import { User } from "../models/entities/user.entity";
import { IUserDto } from "../dtos/responses/auth-response.dto";

export function toUserDto(user: User): IUserDto {
  return {
    id: user.userId,
    name: user.name,
    email: user.email,
  };
}
