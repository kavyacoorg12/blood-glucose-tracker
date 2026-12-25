import { User } from "../../domain/entity/user";
import { IUserDto } from "../dtos/authDto";

export function toLoginOutputDto(user:User):IUserDto
{
  return{
     id:user.userId,
     name:user.name,
     email:user.email
  }
}