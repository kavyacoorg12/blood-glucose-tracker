export interface IUserDto {
  id: string;
  name: string;
  email: string;
}

export interface ISignupResponse {
  message: string;
}

export interface ILoginResponse {
  user: IUserDto;
  accessToken: string;
}

export interface ICurrentUserResponse {
  user: IUserDto;
}
