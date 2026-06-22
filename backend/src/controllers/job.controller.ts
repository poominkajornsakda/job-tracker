import { Response, NextFunction } from "express";
import { jobService } from "../services/job.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const jobController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const result = await jobService.list(req.user!.userId, req.query as any);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const job = await jobService.getById(req.user!.userId, req.params.id);
      res.status(200).json({ success: true, data: job });
    } catch (err) {
      next(err);
    }
  },

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const job = await jobService.create(req.user!.userId, req.body);
      res.status(201).json({
        success: true,
        message: "เพิ่มข้อมูลการสมัครงานสำเร็จ",
        data: job,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const job = await jobService.update(
        req.user!.userId,
        req.params.id,
        req.body
      );
      res.status(200).json({
        success: true,
        message: "แก้ไขข้อมูลสำเร็จ",
        data: job,
      });
    } catch (err) {
      next(err);
    }
  },

  async remove(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await jobService.remove(req.user!.userId, req.params.id);
      res.status(200).json({ success: true, message: "ลบข้อมูลสำเร็จ" });
    } catch (err) {
      next(err);
    }
  },
};
