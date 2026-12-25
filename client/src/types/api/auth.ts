import type { IUserDto } from "../dtos/user";
import type { BackendResponse } from "./api";

export interface ISignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export type ISignupResponse = BackendResponse;
export type ILoginResponse = BackendResponse<IUserDto>;
export type ICurrentUserResponse = BackendResponse<{ user: IUserDto }>;
export type ILogoutResponse = BackendResponse;
