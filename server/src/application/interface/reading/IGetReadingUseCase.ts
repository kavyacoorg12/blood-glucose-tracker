import { IGetReadingRequest, IGetReadingResponse } from "../../interfaceType/readingType";

export interface IGetReadingUseCase {
  execute(request: IGetReadingRequest): Promise<IGetReadingResponse>;
}