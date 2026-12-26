import { Request, Response, NextFunction } from "express";
import { TimeSlot } from "../models/enums/reading.enum";
import { readingMessages } from "../constants/reading.constants";
import {
  invalidRequestMessage,
  isRecord,
  isValidDate,
  isValidUuid,
  sendValidationError,
} from "../utils/validation-error";

const isTimeSlot = (value: unknown): value is TimeSlot =>
  typeof value === "string" &&
  Object.values(TimeSlot).includes(value as TimeSlot);

const isFutureUtcDate = (date: string): boolean => {
  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  const today = new Date();
  today.setUTCHours(23, 59, 59, 999);
  return parsedDate > today;
};

export const validateCreateReading = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!isRecord(req.body)) {
    return sendValidationError(res, invalidRequestMessage);
  }
  const { date, timeSlot, value } = req.body;

  if (!date) {
    return sendValidationError(res, readingMessages.ERROR.DATE_REQUIRED);
  }

  if (typeof date !== "string" || !isValidDate(date)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_DATE);
  }

  if (isFutureUtcDate(date)) {
    return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
  }

  if (!timeSlot) {
    return sendValidationError(res, readingMessages.ERROR.TIME_SLOT_REQUIRED);
  }

  if (!isTimeSlot(timeSlot)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_TIME_SLOT);
  }

  if (value === undefined || value === null || value === "") {
    return sendValidationError(res, readingMessages.ERROR.VALUE_REQUIRED);
  }

  if (typeof value !== "number" || !Number.isInteger(value)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_VALUE);
  }

  if (value < 40) {
    return sendValidationError(res, readingMessages.ERROR.VALUE_TOO_LOW);
  }

  if (value > 600) {
    return sendValidationError(res, readingMessages.ERROR.VALUE_TOO_HIGH);
  }

  next();
};

export const validateUpdateReading = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!isRecord(req.body)) {
    return sendValidationError(res, invalidRequestMessage);
  }
  const { date, timeSlot, value } = req.body;

  if (date === undefined && timeSlot === undefined && value === undefined) {
    return sendValidationError(res, readingMessages.ERROR.NO_UPDATE_FIELDS);
  }

  if (date !== undefined) {
    if (!date) {
      return sendValidationError(res, readingMessages.ERROR.DATE_REQUIRED);
    }
    if (typeof date !== "string" || !isValidDate(date)) {
      return sendValidationError(res, readingMessages.ERROR.INVALID_DATE);
    }

    if (isFutureUtcDate(date)) {
      return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
    }
  }

  if (timeSlot !== undefined) {
    if (!timeSlot) {
      return sendValidationError(res, readingMessages.ERROR.TIME_SLOT_REQUIRED);
    }

    if (!isTimeSlot(timeSlot)) {
      return sendValidationError(res, readingMessages.ERROR.INVALID_TIME_SLOT);
    }
  }

  if (value !== undefined) {
    if (value === null || value === "") {
      return sendValidationError(res, readingMessages.ERROR.VALUE_REQUIRED);
    }

    if (typeof value !== "number" || !Number.isInteger(value)) {
      return sendValidationError(res, readingMessages.ERROR.INVALID_VALUE);
    }

    if (value < 40) {
      return sendValidationError(res, readingMessages.ERROR.VALUE_TOO_LOW);
    }

    if (value > 600) {
      return sendValidationError(res, readingMessages.ERROR.VALUE_TOO_HIGH);
    }
  }

  next();
};

export const validateGetReadingsByDate = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { date } = req.query;

  if (!date) {
    return sendValidationError(res, readingMessages.ERROR.DATE_REQUIRED);
  }

  if (typeof date !== "string" || !isValidDate(date)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_DATE);
  }

  if (isFutureUtcDate(date)) {
    return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
  }

  next();
};

export const validateReadingId = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const readingId = req.params.readingId;
  if (typeof readingId !== "string" || !isValidUuid(readingId)) {
    return sendValidationError(res, invalidRequestMessage);
  }
  next();
};
