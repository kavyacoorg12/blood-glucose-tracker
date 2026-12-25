import type { ICreateReadingInput, IReadingDto, IUpdateReadingInput } from '../dtos/reading'

/** Frontend data-source contract. HTTP routes and wire response shapes remain undefined until supplied. */
export interface IReadingApi {
  getAllReadings(): Promise<IReadingDto[]>
  getReadingsByDate(date: string): Promise<IReadingDto[]>
  getReadingById(readingId: string): Promise<IReadingDto>
  createReading(input: ICreateReadingInput): Promise<IReadingDto>
  updateReading(readingId: string, input: IUpdateReadingInput): Promise<IReadingDto>
  deleteReading(readingId: string): Promise<void>
}
