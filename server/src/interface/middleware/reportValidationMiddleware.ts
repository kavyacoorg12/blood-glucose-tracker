import { Request, Response, NextFunction } from "express";
import { readingMessages } from "../../shared/constant/readingMessage";
import { sendValidationError, isValidDate } from "../utils/validationError";

export const validateReportQuery = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { date } = req.query;

    if (!date || typeof date !== "string") {
      return sendValidationError(
        res,
        readingMessages.ERROR.INVALID_DATE,
      );
    }

    if (!isValidDate(date)) {
      return sendValidationError(
        res,
        readingMessages.ERROR.INVALID_DATE,
      );
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (parsedDate > today) {
      return sendValidationError(
        res,
        readingMessages.ERROR.FUTURE_DATE,
      );
    }

    next();
  };
};
