import { TimeSlot } from "../../domain/enum/reading";

export interface ICreateReadingDto {
  date: Date;
  timeSlot: TimeSlot;
  value: number;
}

export interface IUpdateReadingDto {
  date?: Date;
  timeSlot?: TimeSlot;
  value?: number;
}

export interface IReadingResponseDto {
  readingId: string;
  date: Date;
  timeSlot: TimeSlot;
  value: number;
  createdAt: Date;
  updatedAt: Date;
}