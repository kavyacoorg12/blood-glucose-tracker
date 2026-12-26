import { Response } from "express";
import { HttpStatus } from "../enum/http-status.enum";
import { generalMessages } from "../constants/general.constants";

export const sendValidationError = (res: Response, message: string): void => {
  res.status(HttpStatus.BAD_REQUEST).json({
    success: false,
    message,
  });
};

export const isValidDate = (date: string): boolean => {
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

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const isValidUuid = (value: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

export const invalidRequestMessage = generalMessages.ERROR.INVALID_INPUT;
