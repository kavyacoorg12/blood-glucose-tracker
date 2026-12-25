import { Router } from "express";
import { authController } from "../../infrastructure/config/di";
import { validateLogin, validateSignup } from "../middleware/authValidation";

const router = Router();

router.post("/signup", validateSignup, authController.signup);
router.post("/login", validateLogin, authController.login);

export default router;
