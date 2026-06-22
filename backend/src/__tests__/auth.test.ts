import bcrypt from "bcryptjs";

// Mock Prisma client เพื่อให้ทดสอบได้โดยไม่ต้องต่อ Database จริง
jest.mock("../utils/prisma", () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

import { prisma } from "../utils/prisma";
import { authService } from "../services/auth.service";
import { AppError } from "../utils/AppError";

const mockedFindUnique = prisma.user.findUnique as jest.Mock;
const mockedCreate = prisma.user.create as jest.Mock;

describe("authService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("register", () => {
    it("สร้าง user ใหม่และคืน token เมื่อ email ยังไม่มีในระบบ", async () => {
      mockedFindUnique.mockResolvedValue(null);
      mockedCreate.mockResolvedValue({
        id: "user-1",
        name: "Test User",
        email: "test@example.com",
        password: "hashed",
        createdAt: new Date(),
      });

      const result = await authService.register({
        name: "Test User",
        email: "test@example.com",
        password: "123456",
      });

      expect(result.token).toBeDefined();
      expect(result.user.email).toBe("test@example.com");
      expect((result.user as any).password).toBeUndefined();
    });

    it("ปฏิเสธเมื่อ email ถูกใช้ไปแล้ว", async () => {
      mockedFindUnique.mockResolvedValue({ id: "existing-user" });

      await expect(
        authService.register({
          name: "Test User",
          email: "duplicate@example.com",
          password: "123456",
        })
      ).rejects.toThrow(AppError);
    });
  });

  describe("login", () => {
    it("login สำเร็จเมื่อ email และ password ถูกต้อง", async () => {
      const hashedPassword = await bcrypt.hash("correct-password", 10);
      mockedFindUnique.mockResolvedValue({
        id: "user-1",
        name: "Test User",
        email: "test@example.com",
        password: hashedPassword,
        createdAt: new Date(),
      });

      const result = await authService.login({
        email: "test@example.com",
        password: "correct-password",
      });

      expect(result.token).toBeDefined();
    });

    it("ปฏิเสธเมื่อรหัสผ่านผิด", async () => {
      const hashedPassword = await bcrypt.hash("correct-password", 10);
      mockedFindUnique.mockResolvedValue({
        id: "user-1",
        name: "Test User",
        email: "test@example.com",
        password: hashedPassword,
        createdAt: new Date(),
      });

      await expect(
        authService.login({
          email: "test@example.com",
          password: "wrong-password",
        })
      ).rejects.toThrow(AppError);
    });

    it("ปฏิเสธเมื่อไม่พบผู้ใช้", async () => {
      mockedFindUnique.mockResolvedValue(null);

      await expect(
        authService.login({
          email: "notfound@example.com",
          password: "any-password",
        })
      ).rejects.toThrow(AppError);
    });
  });
});
