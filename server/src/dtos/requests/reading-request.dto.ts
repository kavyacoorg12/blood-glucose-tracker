import { TimeSlot } from "../../models/enums/reading.enum";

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

export interface ICreateReadingRequest {
  userId: string;
  input: ICreateReadingDto;
}

export interface IUpdateReadingRequest {
  userId: string;
  readingId: string;
  input: IUpdateReadingDto;
}

export interface IDeleteReadingRequest {
  userId: string;
  readingId: string;
}

export interface IGetReadingRequest {
  userId: string;
  readingId: string;
}

export interface IGetAllReadingsRequest {
  userId: string;
}

export interface IGetReadingsByDateRequest {
  userId: string;
  date: Date;
}
