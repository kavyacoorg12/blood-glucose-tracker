import type { BackendResponse } from './api'
import type { IReadingDto } from '../dtos/reading'

export interface IReportSummaryDto {
  highest: number | null
  lowest: number | null
  average: number | null
  totalReadings: number
}

export interface IDailyReportDto {
  date: string
  readings: IReadingDto[]
  summary: IReportSummaryDto
}

export interface IMonthlyReportDto {
  startDate: string
  endDate: string
  summary: IReportSummaryDto
}

export type IDailyReportResponse = BackendResponse<IDailyReportDto>
export type IMonthlyReportResponse = BackendResponse<IMonthlyReportDto>
