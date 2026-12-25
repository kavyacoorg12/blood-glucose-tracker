import {
  ICreateReadingDto,
  IReadingResponseDto,
  IUpdateReadingDto,
} from "../dtos/readingDto";

export interface ICreateReadingRequest {
  userId: string;
  input: ICreateReadingDto;
}

export interface ICreateReadingResponse {
  data: IReadingResponseDto;
}

export interface IUpdateReadingRequest {
    userId: string;
  readingId: string;
  input: IUpdateReadingDto;
}
export interface IUpdateReadingResponse {
  data: IReadingResponseDto;
}
export interface IDeleteReadingRequest {
  userId: string;
  readingId: string;
}

export interface IDeleteReadingResponse {
  message: string;
}

export interface IGetReadingRequest {
  userId: string;
  readingId: string;
}

export interface IGetReadingResponse {
  data: IReadingResponseDto;
}


export interface IGetAllReadingsRequest {
  userId: string;
}

export interface IGetAllReadingsResponse {
  data: IReadingResponseDto[];
}


export interface IGetReadingsByDateRequest {
  userId: string;
  date: Date;
}

export interface IGetReadingsByDateResponse {
  data: IReadingResponseDto[];
}