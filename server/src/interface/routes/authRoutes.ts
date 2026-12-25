import { Router } from "express";
import { authController } from "../../infrastructure/config/di";
import { authenticate } from "../middleware/authenticateMiddleware";
import { validateLogin, validateSignup } from "../middleware/authValidation";

const router = Router();

router.post("/signup", validateSignup, authController.signup);
router.post("/login", validateLogin, authController.login);
router.get("/me", authenticate, authController.currentUser);
router.post("/logout", authController.logout);

export default router;
