import { ILoginRequest, ILoginResponse } from "../interfaceType/authType";

export interface ILoginUseCase
{
  execute(input:ILoginRequest):Promise<ILoginResponse>
}