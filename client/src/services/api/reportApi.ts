import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { REPORT_API_ROUTES } from '../../constants/apiRoutes/reportRoutes'
import type { BackendResponse } from '../../types/api/api'
import type { IDailyReportDto, IDailyReportResponse, IMonthlyReportDto, IMonthlyReportResponse } from '../../types/api/report'
import api, { axiosWrapper } from '../axiosWrapper'

function reportErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: unknown }>(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message.trim()) return message
    if (!error.response) return 'Unable to connect to the server. Check your connection and try again.'
    return fallback
  }
  return fallback
}

async function getReport<T>(request: Promise<AxiosResponse<BackendResponse<T>>>): Promise<T> {
  try {
    const response = await axiosWrapper<BackendResponse<T>>(request)
    if (!response.data.success || response.data.data === undefined) {
      throw new Error(response.data.message || 'The report response was incomplete.')
    }
    return response.data.data
  } catch (error: unknown) {
    throw new Error(reportErrorMessage(error, 'Could not load report data. Please try again.'), { cause: error })
  }
}

export const reportApi = {
  getDailyReport(date: string): Promise<IDailyReportDto> {
    return getReport<IDailyReportDto>(
      api.get<IDailyReportResponse>(REPORT_API_ROUTES.daily, { params: { date } }),
    )
  },

  getMonthToDateReport(date: string): Promise<IMonthlyReportDto> {
    return getReport<IMonthlyReportDto>(
      api.get<IMonthlyReportResponse>(REPORT_API_ROUTES.monthToDate, { params: { date } }),
    )
  },

  getPreviousMonthReport(date: string): Promise<IMonthlyReportDto> {
    return getReport<IMonthlyReportDto>(
      api.get<IMonthlyReportResponse>(REPORT_API_ROUTES.previousMonth, { params: { date } }),
    )
  },
}
