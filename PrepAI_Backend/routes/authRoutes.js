import { Router } from "express";
import { login, register } from "../controllers/authController.js";
import verifyRecaptcha from "../middleware/verifyRecaptcha.js";

const router = Router();
router.post("/register", verifyRecaptcha("register"), register);
router.post("/login", verifyRecaptcha("login"), login);
export default router;