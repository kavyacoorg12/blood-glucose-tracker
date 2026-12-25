import { ISignupRequest, ISignupResponse } from "../interfaceType/authType";

export interface ISignUpUseCase{
  execute(input:ISignupRequest):Promise<ISignupResponse>
}