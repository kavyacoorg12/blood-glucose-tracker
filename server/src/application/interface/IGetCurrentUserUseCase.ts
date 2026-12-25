import { ICurrentUserResponse } from "../interfaceType/userType";

export interface IGetCurrentUserUseCase {
  execute(userId: string): Promise<ICurrentUserResponse>;
}