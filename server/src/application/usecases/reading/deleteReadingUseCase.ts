import { AppError } from "../../../domain/errors/appError";
import { IReadingRepository } from "../../../domain/repositoryInterface/IReadingRepository";
import { readingMessages } from "../../../shared/constant/readingMessage";
import { HttpStatus } from "../../../shared/enum/httpStatus";
import { IDeleteReadingUseCase } from "../../interface/reading/IDeleteReadingUseCase";
import {
  IDeleteReadingRequest,
  IDeleteReadingResponse,
} from "../../interfaceType/readingType";

export class DeleteReadingUseCase implements IDeleteReadingUseCase {
  constructor(
    private readonly _readingRepository: IReadingRepository,
  ) {}

  async execute(
    request: IDeleteReadingRequest,
  ): Promise<IDeleteReadingResponse> {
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

    await this._readingRepository.delete(readingId, userId);

    return {
      message: readingMessages.SUCCESS.DELETED,
    };
  }
}