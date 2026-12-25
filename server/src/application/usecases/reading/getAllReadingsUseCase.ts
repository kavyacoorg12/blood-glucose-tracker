import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { IGetAllReadingsUseCase } from "../../interface/reading/IGetAllReadingsUseCase";
import {
  IGetAllReadingsRequest,
  IGetAllReadingsResponse,
} from "../../interfaceType/readingType";
import { toReadingResponseDto } from "../../mapper/readingMapper";

export class GetAllReadingsUseCase implements IGetAllReadingsUseCase {
  constructor(
    private readonly _readingRepository: IReadingRepository,
  ) {}

  async execute(
    request: IGetAllReadingsRequest,
  ): Promise<IGetAllReadingsResponse> {
    const readings = await this._readingRepository.findAllByUser(
      request.userId,
    );

    return {
      data: readings.map(toReadingResponseDto),
    };
  }
}