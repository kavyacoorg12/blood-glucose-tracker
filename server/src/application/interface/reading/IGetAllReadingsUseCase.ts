import { IGetAllReadingsRequest, IGetAllReadingsResponse } from "../../interfaceType/readingType";

export interface IGetAllReadingsUseCase {
  execute(request: IGetAllReadingsRequest): Promise<IGetAllReadingsResponse>;
}