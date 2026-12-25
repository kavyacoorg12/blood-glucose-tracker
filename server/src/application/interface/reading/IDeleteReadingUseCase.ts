import { IDeleteReadingRequest, IDeleteReadingResponse } from "../../interfaceType/readingType";

export interface IDeleteReadingUseCase {
  execute(request: IDeleteReadingRequest): Promise<IDeleteReadingResponse>;
}