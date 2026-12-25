import { IReadingResponseDto } from "../dtos/readingDto";

export interface IReportSummary {
  highest: number | null;
  lowest: number | null;
  average: number | null;
  totalReadings: number;
}
export enum ReportPeriod {
  MONTH_TO_DATE = "MONTH_TO_DATE",
  PREVIOUS_MONTH = "PREVIOUS_MONTH",
}

export interface IDailyReportRequest {
  userId: string;
  date: Date;
}

export interface IDailyReportResponse {
  date: Date;
  readings: IReadingResponseDto[];
  summary: IReportSummary;
}

export interface IMonthlyReportRequest {
  userId: string;
  date: Date;
  period: ReportPeriod;
}

export interface IMonthlyReportResponse {
  startDate: Date;
  endDate: Date;
  summary: IReportSummary;
}