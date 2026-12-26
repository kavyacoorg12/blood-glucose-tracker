import { Router } from "express";
import { authenticate, authController } from "../di/container";
import {
  validateLogin,
  validateSignup,
} from "../middleware/auth-validation.middleware";

const router = Router();

router.post("/signup", validateSignup, authController.signup);
router.post("/login", validateLogin, authController.login);
router.get("/me", authenticate, authController.currentUser);
router.post("/logout", authController.logout);

export default router;
