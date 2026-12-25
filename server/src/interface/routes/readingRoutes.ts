import { Router } from "express";
import { readingController } from "../../infrastructure/config/di";
import { authenticate } from "../middleware/authenticateMiddleware";
import { validateCreateReading, validateGetReadingsByDate, validateUpdateReading } from "../middleware/readingValidationMiddleware";

const router = Router();

router.use(authenticate);

router.post("/",validateCreateReading, readingController.createReading);
router.get("/", readingController.getAllReadings);
router.get("/date", validateGetReadingsByDate,readingController.getReadingsByDate);
router.get("/:readingId", readingController.getReading);
router.patch("/:readingId",validateUpdateReading, readingController.updateReading);
router.delete("/:readingId", readingController.deleteReading);

export default router;