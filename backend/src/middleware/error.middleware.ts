import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("[ERROR]", err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // Prisma unique constraint violation (e.g. email already in use)
  if ((err as any).code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "ข้อมูลนี้มีอยู่ในระบบแล้ว",
    });
  }

  return res.status(500).json({
    success: false,
    message: "เกิดข้อผิดพลาดบางอย่างในระบบ กรุณาลองใหม่อีกครั้ง",
  });
}

export function notFoundMiddleware(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `ไม่พบ Route: ${req.method} ${req.originalUrl}`,
  });
}
