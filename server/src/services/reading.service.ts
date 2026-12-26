import { AppError } from "../exceptions/app-error";
import { IReadingRepository } from "../repositories/interfaces/reading.repository.interface";
import { readingMessages } from "../constants/reading.constants";
import { HttpStatus } from "../enum/http-status.enum";
import { IReadingService } from "./interfaces/reading.service.interface";
import {
  ICreateReadingRequest,
  IDeleteReadingRequest,
  IGetAllReadingsRequest,
  IGetReadingRequest,
  IGetReadingsByDateRequest,
  IUpdateReadingRequest,
} from "../dtos/requests/reading-request.dto";
import {
  IDeleteReadingResponse,
  IReadingListResponse,
  ISingleReadingResponse,
} from "../dtos/responses/reading-response.dto";
import { toReadingResponseDto } from "../mappers/reading.mapper";

export class ReadingService implements IReadingService {
  constructor(private readonly _readingRepository: IReadingRepository) {}

  async create(
    request: ICreateReadingRequest,
  ): Promise<ISingleReadingResponse> {
    const { userId, input } = request;
    if (
      await this._readingRepository.existsByDateAndSlot(
        userId,
        input.date,
        input.timeSlot,
      )
    ) {
      throw new AppError(
        readingMessages.ERROR.ALREADY_EXISTS,
        HttpStatus.CONFLICT,
      );
    }
    const reading = await this._readingRepository.create({ userId, ...input });
    return { data: toReadingResponseDto(reading) };
  }

  async update(
    request: IUpdateReadingRequest,
  ): Promise<ISingleReadingResponse> {
    const { userId, readingId, input } = request;
    const existingReading = await this._readingRepository.findById(
      readingId,
      userId,
    );
    if (!existingReading) {
      throw new AppError(readingMessages.ERROR.NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    const date = input.date ?? existingReading.date;
    const timeSlot = input.timeSlot ?? existingReading.timeSlot;
    if (
      await this._readingRepository.existsByDateAndSlot(
        userId,
        date,
        timeSlot,
        readingId,
      )
    ) {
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
    return { data: toReadingResponseDto(updatedReading) };
  }

  async delete(
    request: IDeleteReadingRequest,
  ): Promise<IDeleteReadingResponse> {
    const { userId, readingId } = request;
    const reading = await this._readingRepository.findById(readingId, userId);
    if (!reading) {
      throw new AppError(readingMessages.ERROR.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    await this._readingRepository.delete(readingId, userId);
    return { message: readingMessages.SUCCESS.DELETED };
  }

  async getById(request: IGetReadingRequest): Promise<ISingleReadingResponse> {
    const reading = await this._readingRepository.findById(
      request.readingId,
      request.userId,
    );
    if (!reading) {
      throw new AppError(readingMessages.ERROR.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    return { data: toReadingResponseDto(reading) };
  }

  async getAll(request: IGetAllReadingsRequest): Promise<IReadingListResponse> {
    const readings = await this._readingRepository.findAllByUser(
      request.userId,
    );
    return { data: readings.map(toReadingResponseDto) };
  }

  async getByDate(
    request: IGetReadingsByDateRequest,
  ): Promise<IReadingListResponse> {
    const readings = await this._readingRepository.findByDate(
      request.userId,
      request.date,
    );
    return { data: readings.map(toReadingResponseDto) };
  }
}
