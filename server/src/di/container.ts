import { AuthController } from "../controllers/auth.controller";
import { ReadingController } from "../controllers/reading.controller";
import { ReportController } from "../controllers/report.controller";
import { ReadingRepository } from "../repositories/reading.repository";
import { UserRepository } from "../repositories/user.repository";
import { PasswordService } from "../infrastructure/services/password.service";
import { JwtTokenService } from "../infrastructure/services/token.service";
import { AuthService } from "../services/auth.service";
import { ReadingService } from "../services/reading.service";
import { ReportService } from "../services/report.service";
import { createAuthenticate } from "../middleware/authenticate.middleware";

const userRepository = new UserRepository();
const readingRepository = new ReadingRepository();

const passwordService = new PasswordService();
const tokenService = new JwtTokenService();

const authService = new AuthService(
  userRepository,
  passwordService,
  tokenService,
);
const readingService = new ReadingService(readingRepository);
const reportService = new ReportService(readingRepository);

export const authenticate = createAuthenticate(tokenService);

export const authController = new AuthController(authService);
export const readingController = new ReadingController(readingService);
export const reportController = new ReportController(reportService);
