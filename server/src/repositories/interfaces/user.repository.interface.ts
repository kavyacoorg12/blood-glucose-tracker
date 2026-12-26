import { User } from "../../models/entities/user.entity";

export interface IUserRepository {
  create(user: Pick<User, "name" | "email" | "passwordHash">): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(userId: string): Promise<User | null>;
}
