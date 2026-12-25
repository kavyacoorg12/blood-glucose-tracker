import { IUserDto } from "../dtos/authDto";

export interface ISignupRequest {
  name: string;
  email: string;
  password: string;
}
export interface ILoginRequest {
  email: string;
  password: string;
}
export interface ISignupResponse {
  message:string
}

export interface ILoginResponse {
  user: IUserDto;
  accessToken: string;
}
