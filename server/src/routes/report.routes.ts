import { Router } from "express";
import { validateReportQuery } from "../middleware/report-validation.middleware";
import { authenticate, reportController } from "../di/container";

const router = Router();

router.use(authenticate);

router.get("/daily", validateReportQuery(), reportController.getDailyReport);
router.get(
  "/month-to-date",
  validateReportQuery(),
  reportController.getMonthToDateReport,
);
router.get(
  "/previous-month",
  validateReportQuery(),
  reportController.getPreviousMonthReport,
);

export default router;
