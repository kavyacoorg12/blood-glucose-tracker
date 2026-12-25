import { IGetReadingsByDateRequest, IGetReadingsByDateResponse } from "../../interfaceType/readingType";

export interface IGetReadingsByDateUseCase {
  execute(request: IGetReadingsByDateRequest): Promise<IGetReadingsByDateResponse>;
}