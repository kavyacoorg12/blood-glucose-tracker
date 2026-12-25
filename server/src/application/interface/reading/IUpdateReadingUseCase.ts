import { IUpdateReadingRequest, IUpdateReadingResponse } from "../../interfaceType/readingType";

export interface IUpdateReadingUseCase {
  execute(request: IUpdateReadingRequest): Promise<IUpdateReadingResponse>;
}