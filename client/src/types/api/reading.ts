import type { ICreateReadingInput, IReadingDto, IUpdateReadingInput } from '../dtos/reading'

export interface IReadingApi {
  getAllReadings(): Promise<IReadingDto[]>
  getReadingsByDate(date: string): Promise<IReadingDto[]>
  getReadingById(readingId: string): Promise<IReadingDto>
  createReading(input: ICreateReadingInput): Promise<IReadingDto>
  updateReading(readingId: string, input: IUpdateReadingInput): Promise<IReadingDto>
  deleteReading(readingId: string): Promise<void>
}
