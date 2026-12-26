import { GlucoseReading } from "../../models/entities/reading.entity";
import { TimeSlot } from "../../models/enums/reading.enum";

export interface IReadingRepository {
  create(
    reading: Pick<GlucoseReading, "userId" | "date" | "timeSlot" | "value">,
  ): Promise<GlucoseReading>;
  findById(readingId: string, userId: string): Promise<GlucoseReading | null>;
  findByDate(userId: string, date: Date): Promise<GlucoseReading[]>;
  findAllByUser(userId: string): Promise<GlucoseReading[]>;
  update(
    readingId: string,
    userId: string,
    data: Partial<Pick<GlucoseReading, "date" | "timeSlot" | "value">>,
  ): Promise<GlucoseReading>;
  delete(readingId: string, userId: string): Promise<void>;
  existsByDateAndSlot(
    userId: string,
    date: Date,
    timeSlot: TimeSlot,
    readingId?: string,
  ): Promise<boolean>;
  findByDateRange(
    userId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<GlucoseReading[]>;
}
