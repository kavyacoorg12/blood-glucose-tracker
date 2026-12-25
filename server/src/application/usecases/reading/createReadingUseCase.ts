import { AppError } from "../../../domain/errors/appError";
import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { readingMessages } from "../../../shared/constant/readingMessage";
import { HttpStatus } from "../../../shared/enum/httpStatus";
import { ICreateReadingUseCase } from "../../interface/reading/ICreateReadingUseCase";
import {
  ICreateReadingRequest,
  ICreateReadingResponse,
} from "../../interfaceType/readingType";
import { toReadingResponseDto } from "../../mapper/readingMapper";

export class CreateReadingUseCase implements ICreateReadingUseCase {
  constructor(private readonly _readingRepository: IReadingRepository) {}

  async execute(
    request: ICreateReadingRequest,
  ): Promise<ICreateReadingResponse> {
    const { userId, input } = request;

    const alreadyExists = await this._readingRepository.existsByDateAndSlot(
      userId,
      input.date,
      input.timeSlot,
    );

    if (alreadyExists) {
      throw new AppError(
        readingMessages.ERROR.ALREADY_EXISTS,
        HttpStatus.CONFLICT,
      );
    }

    const reading = await this._readingRepository.create({
      userId,
      ...input,
    });

    return {
      data: toReadingResponseDto(reading),
    };
  }
}
