import { Router } from "express";
import { authenticate, readingController } from "../di/container";
import {
  validateCreateReading,
  validateGetReadingsByDate,
  validateReadingId,
  validateUpdateReading,
} from "../middleware/reading-validation.middleware";

const router = Router();

router.use(authenticate);

router.post("/", validateCreateReading, readingController.createReading);
router.get("/", readingController.getAllReadings);
router.get(
  "/date",
  validateGetReadingsByDate,
  readingController.getReadingsByDate,
);
router.get("/:readingId", validateReadingId, readingController.getReading);
router.patch(
  "/:readingId",
  validateReadingId,
  validateUpdateReading,
  readingController.updateReading,
);
router.delete(
  "/:readingId",
  validateReadingId,
  readingController.deleteReading,
);

export default router;
