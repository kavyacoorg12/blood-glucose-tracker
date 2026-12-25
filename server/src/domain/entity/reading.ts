import { TimeSlot } from "../enum/reading";

export interface Reading {
  readingId: string;
  userId: string;
  date: Date;
  timeSlot: TimeSlot;
  value: number;
  createdAt: Date;
  updatedAt: Date;
}