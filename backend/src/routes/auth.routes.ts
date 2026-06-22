import { Router } from "express";
import { body } from "express-validator";
import { authController } from "../controllers/auth.controller";
import { validateRequest } from "../middleware/validate.middleware";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("กรุณากรอกชื่อ"),
    body("email").isEmail().withMessage("รูปแบบอีเมลไม่ถูกต้อง"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
  ],
  validateRequest,
  authController.register
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("รูปแบบอีเมลไม่ถูกต้อง"),
    body("password").notEmpty().withMessage("กรุณากรอกรหัสผ่าน"),
  ],
  validateRequest,
  authController.login
);

router.get("/profile", authMiddleware, authController.profile);

export default router;
