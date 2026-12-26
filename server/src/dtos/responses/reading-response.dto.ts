import { TimeSlot } from "../../models/enums/reading.enum";

export interface IReadingResponseDto {
  readingId: string;
  date: Date;
  timeSlot: TimeSlot;
  value: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReadingListResponse {
  data: IReadingResponseDto[];
}

export interface ISingleReadingResponse {
  data: IReadingResponseDto;
}

export interface IDeleteReadingResponse {
  message: string;
}
