import { z } from 'zod'
import { READING_TIME_SLOTS } from '../../types/dtos/reading'

export const readingSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.enum(READING_TIME_SLOTS, { message: 'Choose a time slot' }),
  value: z.coerce
    .number({ message: 'Enter a glucose value' })
    .int('Glucose value must be a whole number')
    .min(40, 'Glucose value must be at least 40 mg/dL')
    .max(600, 'Glucose value must not exceed 600 mg/dL'),
})

export type ReadingFormValues = z.infer<typeof readingSchema>
