export const READING_TIME_SLOTS = [
  'MORNING_FASTING',
  'AFTER_BREAKFAST',
  'AFTER_LUNCH',
  'AFTER_DINNER',
] as const

export type ReadingTimeSlot = (typeof READING_TIME_SLOTS)[number]

export interface IReadingDto {
  readingId: string
  date: string
  timeSlot: ReadingTimeSlot
  value: number
  createdAt: string
  updatedAt: string
}

export type ICreateReadingInput = Pick<IReadingDto, 'date' | 'timeSlot' | 'value'>
export type IUpdateReadingInput = Partial<ICreateReadingInput>
