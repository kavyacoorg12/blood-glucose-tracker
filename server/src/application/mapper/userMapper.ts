import { User } from "../../../generated/prisma/client";
import { IUserDto } from "../dtos/authDto";

  export function toCurrentUserOutputDto(user:User):IUserDto
  {
    return{
        id:user.userId,
     name:user.name,
     email:user.email
    }
  }
