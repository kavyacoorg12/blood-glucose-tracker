import { Router } from "express";
import { authenticate } from "../middleware/authenticateMiddleware";
import { validateReportQuery } from "../middleware/reportValidationMiddleware";
import { reportController } from "../../infrastructure/config/di";

const router = Router();

router.use(authenticate);

router.get("/daily", validateReportQuery(), reportController.getDailyReport);
router.get("/month-to-date", validateReportQuery(), reportController.getMonthToDateReport);
router.get("/previous-month", validateReportQuery(), reportController.getPreviousMonthReport);

export default router;
