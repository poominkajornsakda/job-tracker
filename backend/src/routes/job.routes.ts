import { Router } from "express";
import { body } from "express-validator";
import { jobController } from "../controllers/job.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { validateRequest } from "../middleware/validate.middleware";

const router = Router();

// ทุก Route ในไฟล์นี้ต้อง Login ก่อนเท่านั้น (Protected Route)
router.use(authMiddleware);

const jobValidationRules = [
  body("companyName").trim().notEmpty().withMessage("กรุณากรอกชื่อบริษัท"),
  body("position").trim().notEmpty().withMessage("กรุณากรอกตำแหน่งงาน"),
  body("jobUrl")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("รูปแบบ URL ไม่ถูกต้อง"),
  body("status")
    .optional()
    .isIn(["Applied", "Screening", "Interview", "Offer", "Rejected"])
    .withMessage("สถานะไม่ถูกต้อง"),
];

router.get("/", jobController.list);
router.get("/:id", jobController.getById);
router.post("/", jobValidationRules, validateRequest, jobController.create);
router.put("/:id", jobValidationRules, validateRequest, jobController.update);
router.delete("/:id", jobController.remove);

export default router;
