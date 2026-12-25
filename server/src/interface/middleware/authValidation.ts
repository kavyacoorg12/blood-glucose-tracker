import { Request, Response, NextFunction } from "express";
import { authMessages } from "../../shared/constant/authMessage";
import { sendValidationError } from "../utils/validationError";

export const validateSignup = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { name, email, password } = req.body;

  if (typeof name !== "string" || !name.trim())
    return sendValidationError(res, authMessages.ERROR.INVALID_NAME);

  if (name.trim().length > 50)
    return sendValidationError(res, authMessages.ERROR.NAME_TOO_LONG);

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
