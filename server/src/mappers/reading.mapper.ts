import { GlucoseReading } from "../models/entities/reading.entity";
import { IReadingResponseDto } from "../dtos/responses/reading-response.dto";

export const toReadingResponseDto = (
  reading: GlucoseReading,
): IReadingResponseDto => {
  return {
    readingId: reading.readingId,
    date: reading.date,
    timeSlot: reading.timeSlot,
    value: reading.value,
    createdAt: reading.createdAt,
    updatedAt: reading.updatedAt,
  };
};
