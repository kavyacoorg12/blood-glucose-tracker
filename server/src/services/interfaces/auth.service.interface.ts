import {
  ILoginRequest,
  ISignupRequest,
} from "../../dtos/requests/auth-request.dto";
import {
  ICurrentUserResponse,
  ILoginResponse,
  ISignupResponse,
} from "../../dtos/responses/auth-response.dto";

export interface IAuthService {
  signup(input: ISignupRequest): Promise<ISignupResponse>;
  login(input: ILoginRequest): Promise<ILoginResponse>;
  getCurrentUser(userId: string): Promise<ICurrentUserResponse>;
}
