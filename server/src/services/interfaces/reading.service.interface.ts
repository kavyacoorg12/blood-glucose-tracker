import {
  ICreateReadingRequest,
  IDeleteReadingRequest,
  IGetAllReadingsRequest,
  IGetReadingRequest,
  IGetReadingsByDateRequest,
  IUpdateReadingRequest,
} from "../../dtos/requests/reading-request.dto";
import {
  IDeleteReadingResponse,
  IReadingListResponse,
  ISingleReadingResponse,
} from "../../dtos/responses/reading-response.dto";

export interface IReadingService {
  create(request: ICreateReadingRequest): Promise<ISingleReadingResponse>;
  update(request: IUpdateReadingRequest): Promise<ISingleReadingResponse>;
  delete(request: IDeleteReadingRequest): Promise<IDeleteReadingResponse>;
  getById(request: IGetReadingRequest): Promise<ISingleReadingResponse>;
  getAll(request: IGetAllReadingsRequest): Promise<IReadingListResponse>;
  getByDate(request: IGetReadingsByDateRequest): Promise<IReadingListResponse>;
}
