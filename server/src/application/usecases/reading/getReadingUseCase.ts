import { AppError } from "../../../domain/errors/appError";
import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { readingMessages } from "../../../shared/constant/readingMessage";
import { HttpStatus } from "../../../shared/enum/httpStatus";
import { IGetReadingUseCase } from "../../interface/reading/IGetReadingUseCase";
import {
  IGetReadingRequest,
  IGetReadingResponse,
} from "../../interfaceType/readingType";
import { toReadingResponseDto } from "../../mapper/readingMapper";

export class GetReadingUseCase implements IGetReadingUseCase {
  constructor(
    private readonly _readingRepository: IReadingRepository,
  ) {}

  async execute(
    request: IGetReadingRequest,
  ): Promise<IGetReadingResponse> {
    const { userId, readingId } = request;

    const reading = await this._readingRepository.findById(
      readingId,
      userId,
    );

    if (!reading) {
      throw new AppError(
        readingMessages.ERROR.NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    return {
      data: toReadingResponseDto(reading),
    };
  }
}