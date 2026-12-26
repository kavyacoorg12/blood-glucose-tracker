import type { User as PrismaUser } from "../../generated/prisma/client";
import { IUserRepository } from "./interfaces/user.repository.interface";
import { User } from "../models/entities/user.entity";
import { prisma } from "../infrastructure/database/connect-db";

export class UserRepository implements IUserRepository {
  async create(user: Pick<User, "name" | "email" | "passwordHash">): Promise<User> {
    return this._map(await prisma.user.create({ data: user }));
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user ? this._map(user) : null;
  }

  async findById(userId: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { userId },
    });
    return user ? this._map(user) : null;
  }

  private _map(user: PrismaUser): User {
    return {
      userId: user.userId,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
