import { AppError } from "../../../domain/errors/appError";
import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { readingMessages } from "../../../shared/constant/readingMessage";
import { HttpStatus } from "../../../shared/enum/httpStatus";
import { IUpdateReadingUseCase } from "../../interface/reading/IUpdateReadingUseCase";
import {
  IUpdateReadingRequest,
  IUpdateReadingResponse,
} from "../../interfaceType/readingType";
import { toReadingResponseDto } from "../../mapper/readingMapper";

export class UpdateReadingUseCase implements IUpdateReadingUseCase {
  constructor(
    private readonly _readingRepository: IReadingRepository,
  ) {}

  async execute(
    request: IUpdateReadingRequest,
  ): Promise<IUpdateReadingResponse> {
    const { userId, readingId, input } = request;

    const existingReading = await this._readingRepository.findById(
      readingId,
      userId,
    );

    if (!existingReading) {
      throw new AppError(
        readingMessages.ERROR.NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    const date = input.date ?? existingReading.date;
    const timeSlot = input.timeSlot ?? existingReading.timeSlot;

    const alreadyExists =
      await this._readingRepository.existsByDateAndSlot(
        userId,
        date,
        timeSlot,
        readingId,
      );

    if (alreadyExists) {
      throw new AppError(
        readingMessages.ERROR.ALREADY_EXISTS,
        HttpStatus.CONFLICT,
      );
    }

    const updatedReading = await this._readingRepository.update(
      readingId,
      userId,
      input,
    );

    return {
      data: toReadingResponseDto(updatedReading),
    };
  }
}