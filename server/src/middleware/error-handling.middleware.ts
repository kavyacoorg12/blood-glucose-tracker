import { Request, Response, NextFunction } from "express";
import { AppError } from "../exceptions/app-error";
import { generalMessages } from "../constants/general.constants";
import { HttpStatus } from "../enum/http-status.enum";

const isMalformedJsonError = (error: unknown): boolean =>
  typeof error === "object" &&
  error !== null &&
  "type" in error &&
  error.type === "entity.parse.failed";

export function notFoundHandler(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  next(
    new AppError(generalMessages.ERROR.ROUTE_NOT_FOUND, HttpStatus.NOT_FOUND),
  );
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  void _next;

  if (isMalformedJsonError(err)) {
    res.status(HttpStatus.BAD_REQUEST).json({
      success: false,
      message: generalMessages.ERROR.INVALID_INPUT,
    });
    return;
  }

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
}
