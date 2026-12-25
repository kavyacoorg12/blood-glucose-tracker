import { GlucoseReading } from "../../domain/entity/reading";
import { IReadingResponseDto } from "../dtos/readingDto";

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