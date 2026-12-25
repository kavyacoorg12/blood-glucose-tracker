import { ICreateReadingRequest, ICreateReadingResponse } from "../../interfaceType/readingType";

export interface ICreateReadingUseCase {
  execute(request: ICreateReadingRequest): Promise<ICreateReadingResponse>;
}