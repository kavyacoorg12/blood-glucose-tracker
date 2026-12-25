import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { READING_API_ROUTES } from '../../constants/apiRoutes/readingRoutes'
import type { BackendResponse } from '../../types/api/api'
import type { IReadingApi } from '../../types/api/reading'
import type { ICreateReadingInput, IReadingDto, IUpdateReadingInput } from '../../types/dtos/reading'
import api, { axiosWrapper } from '../axiosWrapper'

function backendMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: unknown }>(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message.trim()) return message
    if (!error.response) return 'Unable to connect to the server. Check your connection and try again.'
    return fallback
  }
  return error instanceof Error ? error.message : fallback
}

async function requestData<T>(request: Promise<AxiosResponse<BackendResponse<T>>>): Promise<T> {
  try {
    const response = await axiosWrapper<BackendResponse<T>>(request)
    if (!response.data.success || response.data.data === undefined) {
      throw new Error(response.data.message || 'The server returned an unexpected response.')
    }
    return response.data.data
  } catch (error: unknown) {
    throw new Error(backendMessage(error, 'The request could not be completed. Please try again.'), { cause: error })
  }
}

async function requestSuccess(request: Promise<AxiosResponse<BackendResponse>>): Promise<void> {
  try {
    const response = await axiosWrapper<BackendResponse>(request)
    if (!response.data.success) throw new Error(response.data.message || 'The request could not be completed.')
  } catch (error: unknown) {
    throw new Error(backendMessage(error, 'The request could not be completed. Please try again.'), { cause: error })
  }
}

export const readingApi: IReadingApi = {
  getAllReadings: () => requestData<IReadingDto[]>(
    api.get<BackendResponse<IReadingDto[]>>(READING_API_ROUTES.base),
  ),

  getReadingsByDate: (date) => requestData<IReadingDto[]>(
    api.get<BackendResponse<IReadingDto[]>>(READING_API_ROUTES.byDate, { params: { date } }),
  ),

  getReadingById: (readingId) => requestData<IReadingDto>(
    api.get<BackendResponse<IReadingDto>>(READING_API_ROUTES.byId(readingId)),
  ),

  createReading: (input: ICreateReadingInput) => requestData<IReadingDto>(
    api.post<BackendResponse<IReadingDto>>(READING_API_ROUTES.base, input),
  ),

  updateReading: (readingId: string, input: IUpdateReadingInput) => requestData<IReadingDto>(
    api.patch<BackendResponse<IReadingDto>>(READING_API_ROUTES.byId(readingId), input),
  ),

  deleteReading: (readingId: string) => requestSuccess(
    api.delete<BackendResponse>(READING_API_ROUTES.byId(readingId)),
  ),
}
