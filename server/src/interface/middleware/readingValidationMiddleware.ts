import { Request, Response, NextFunction } from "express";
import { TimeSlot } from "../../domain/enum/reading";
import { readingMessages } from "../../shared/constant/readingMessage";
import { sendValidationError } from "../utils/validationError";

const isValidDate = (date: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
};

export const validateCreateReading = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { date, timeSlot, value } = req.body;

  if (!date) {
    return sendValidationError(res, readingMessages.ERROR.DATE_REQUIRED);
  }

  if (typeof date !== "string" || !isValidDate(date)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_DATE);
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  if (parsedDate > today) {
    return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
  }

  if (!timeSlot) {
    return sendValidationError(res, readingMessages.ERROR.TIME_SLOT_REQUIRED);
  }

  if (!Object.values(TimeSlot).includes(timeSlot)) {
    return sendValidationError(res, readingMessages.ERROR.INVALID_TIME_SLOT);
  }

  if (value === undefined || value === null || value === "") {
    return sendValidationError(res, readingMessages.ERROR.VALUE_REQUIRED);
  }

  if (!Number.isInteger(value)) {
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

    const parsedDate = new Date(`${date}T00:00:00`);

    const today = new Date();
    today.setHours(23, 59, 59, 999);

    if (parsedDate > today) {
      return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
    }
  }

  if (timeSlot !== undefined) {
    if (!timeSlot) {
      return sendValidationError(res, readingMessages.ERROR.TIME_SLOT_REQUIRED);
    }

    if (!Object.values(TimeSlot).includes(timeSlot)) {
      return sendValidationError(res, readingMessages.ERROR.INVALID_TIME_SLOT);
    }
  }

  if (value !== undefined) {
    if (value === null || value === "") {
      return sendValidationError(res, readingMessages.ERROR.VALUE_REQUIRED);
    }

    if (!Number.isInteger(value)) {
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

  const parsedDate = new Date(`${date}T00:00:00`);

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  if (parsedDate > today) {
    return sendValidationError(res, readingMessages.ERROR.FUTURE_DATE);
  }

  next();
};
