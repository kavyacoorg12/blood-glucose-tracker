import { TimeSlot } from "../enums/reading.enum";

export interface GlucoseReading {
  readingId: string;
  userId: string;
  date: Date;
  timeSlot: TimeSlot;
  value: number;
  createdAt: Date;
  updatedAt: Date;
}
