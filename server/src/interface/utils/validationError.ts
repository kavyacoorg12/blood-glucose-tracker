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