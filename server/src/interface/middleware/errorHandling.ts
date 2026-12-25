import { Request, Response, NextFunction } from "express";
import { AppError } from "../../domain/errors/appError";
import { generalMessages } from "../../shared/constant/generalMessage";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors || undefined,
    });
    return;
  }

  if (err instanceof Error) {
    console.error(`Error occurred on ${req.method} ${req.originalUrl}`, {
      message: err.message,
      stack: err.stack,
    });
  } else {
    console.error(`Unknown error on ${req.method} ${req.originalUrl}`, {
      error: String(err),
    });
  }

  res.status(500).json({
    success: false,
    message: generalMessages.ERROR.INTERNAL_SERVER_ERROR,
  });
  next();
  return;
}
