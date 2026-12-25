import { User } from "../../../generated/prisma/client";
import { IUserRepository } from "../../domain/repositoryInterface/IUserRepository";
import { prisma } from "../database/connectDB";

export class UserRepository implements IUserRepository {
  async create(user: Pick<User, "name" | "email" | "passwordHash">): Promise<User> {
    return await prisma.user.create({
       data: user,
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(userId: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { userId },
    });
  }
}