import { Request, Response, NextFunction } from "express";
import { verifyToken, TokenPayload } from "../utils/jwt";
import { AppError } from "../utils/AppError";

// ขยาย Express Request เพื่อเก็บข้อมูล user ที่ decode มาจาก JWT
export interface AuthRequest extends Request {
  user?: TokenPayload;
}

export function authMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("ไม่พบ Token กรุณา Login ก่อนใช้งาน", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    req.user = decoded;
    next();
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("Token ไม่ถูกต้องหรือหมดอายุ กรุณา Login ใหม่", 401));
  }
}
