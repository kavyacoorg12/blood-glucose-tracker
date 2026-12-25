import { prisma } from "../database/connectDB";
import { TimeSlot } from "../../domain/enum/reading";
import type {
  Reading as PrismaReading,
  TimeSlot as PrismaTimeSlot,
} from "../../../generated/prisma/client";
import { IReadingRepository } from "../../domain/repositoryInterface/IReadingRepository";
import { GlucoseReading } from "../../domain/entity/reading";

export class ReadingRepository implements IReadingRepository {
  async create(
    reading: Pick<GlucoseReading, "userId" | "date" | "timeSlot" | "value">,
  ): Promise<GlucoseReading> {
    const result = await prisma.reading.create({
      data: {
        ...reading,
        timeSlot: reading.timeSlot as unknown as PrismaTimeSlot,
      },
    });

    return this._map(result);
  }

  async findById(readingId: string, userId: string): Promise<GlucoseReading | null> {
    const result = await prisma.reading.findFirst({
      where: { readingId, userId },
    });

    return result ? this._map(result) : null;
  }

  async findByDate(userId: string, date: Date): Promise<GlucoseReading[]> {
    const results = await prisma.reading.findMany({
      where: { userId, date },
      orderBy: { timeSlot: "asc" },
    });

    return results.map((result) => this._map(result));
  }

  async findAllByUser(userId: string): Promise<GlucoseReading[]> {
    const results = await prisma.reading.findMany({
      where: { userId },
      orderBy: { date: "desc" },
    });

    return results.map((result) => this._map(result));
  }

  async update(
    readingId: string,
    userId: string,
    data: Partial<Pick<GlucoseReading, "date" | "timeSlot" | "value">>,
  ): Promise<GlucoseReading> {
    const result = await prisma.reading.update({
      where: { readingId, userId },
      data: {
        ...data,
        ...(data.timeSlot && {
          timeSlot: data.timeSlot as unknown as PrismaTimeSlot,
        }),
      },
    });

    return this._map(result);
  }

  async delete(readingId: string, userId: string): Promise<void> {
    await prisma.reading.deleteMany({
      where: { readingId, userId },
    });
  }

  async existsByDateAndSlot(
    userId: string,
    date: Date,
    timeSlot: TimeSlot,
    readingId?: string,
  ): Promise<boolean> {
    const result = await prisma.reading.findFirst({
      where: {
        userId,
        date,
        timeSlot: timeSlot as unknown as PrismaTimeSlot,
        ...(readingId && {
          NOT: { readingId },
        }),
      },
      select: { readingId: true },
    });

    return result !== null;
  }
async findByDateRange(
  userId: string,
  startDate: Date,
  endDate: Date,
): Promise<GlucoseReading[]> {
  const readings = await prisma.reading.findMany({
    where: {
      userId,
      date: {
        gte: startDate,
        lte: endDate,
      },
    },
    orderBy: {
      date: "asc",
    },
  });

  return readings.map((reading) => this._map(reading));
}
  private _map(result: PrismaReading): GlucoseReading {
    return {
      readingId: result.readingId,
      userId: result.userId,
      date: result.date,
      timeSlot: result.timeSlot as unknown as TimeSlot,
      value: result.value,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    };
  }
}
