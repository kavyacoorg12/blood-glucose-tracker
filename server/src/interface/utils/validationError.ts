import { Response } from "express";
import { HttpStatus } from "../../shared/enum/httpStatus";

export const sendValidationError = (
  res: Response,
  message: string
): void => {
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