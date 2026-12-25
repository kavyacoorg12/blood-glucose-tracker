import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { IGetReadingsByDateUseCase } from "../../interface/reading/IGetReadingsByDateUseCase";
import {
  IGetReadingsByDateRequest,
  IGetReadingsByDateResponse,
} from "../../interfaceType/readingType";
import { toReadingResponseDto } from "../../mapper/readingMapper";

export class GetReadingsByDateUseCase implements IGetReadingsByDateUseCase {
  constructor(
    private readonly _readingRepository: IReadingRepository,
  ) {}

  async execute(
    request: IGetReadingsByDateRequest,
  ): Promise<IGetReadingsByDateResponse> {
    const readings = await this._readingRepository.findByDate(
      request.userId,
      request.date,
    );

    return {
      data: readings.map(toReadingResponseDto),
    };
  }
}
