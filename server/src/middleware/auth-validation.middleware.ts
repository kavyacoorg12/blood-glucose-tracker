import { Request, Response, NextFunction } from "express";
import { authMessages } from "../constants/auth.constants";
import {
  invalidRequestMessage,
  isRecord,
  sendValidationError,
} from "../utils/validation-error";

export const validateSignup = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!isRecord(req.body)) {
    return sendValidationError(res, invalidRequestMessage);
  }
  const { name, email, password } = req.body;

  if (typeof name !== "string" || !name.trim())
    return sendValidationError(res, authMessages.ERROR.NAME_REQUIRED);

  const normalizedName = name.trim();

  if (normalizedName.length > 50)
    return sendValidationError(res, authMessages.ERROR.NAME_TOO_LONG);

  if ((normalizedName.match(/\p{L}/gu)?.length ?? 0) < 2)
    return sendValidationError(res, authMessages.ERROR.INVALID_NAME);

  req.body.name = normalizedName;

  if (!email)
    return sendValidationError(res, authMessages.ERROR.EMAIL_REQUIRED);

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return sendValidationError(res, authMessages.ERROR.INVALID_EMAIL);

  if (!password) {
    return sendValidationError(res, authMessages.ERROR.PASSWORD_REQUIRED);
  }

  if (
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    return sendValidationError(res, authMessages.ERROR.INVALID_PASSWORD);
  }
  next();
};

export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!isRecord(req.body)) {
    return sendValidationError(res, invalidRequestMessage);
  }
  const { email, password } = req.body;

  if (!email)
    return sendValidationError(res, authMessages.ERROR.EMAIL_REQUIRED);

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return sendValidationError(res, authMessages.ERROR.INVALID_EMAIL);

  if (!password)
    return sendValidationError(res, authMessages.ERROR.PASSWORD_REQUIRED);

  if (typeof password !== "string")
    return sendValidationError(res, authMessages.ERROR.INVALID_PASSWORD);

  next();
};
