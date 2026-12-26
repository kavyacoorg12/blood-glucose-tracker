import { IReadingResponseDto } from "./reading-response.dto";

export interface IReportSummary {
  highest: number | null;
  lowest: number | null;
  average: number | null;
  totalReadings: number;
}

export interface IDailyReportResponse {
  date: Date;
  readings: IReadingResponseDto[];
  summary: IReportSummary;
}

export interface IMonthlyReportResponse {
  startDate: Date;
  endDate: Date;
  summary: IReportSummary;
}
