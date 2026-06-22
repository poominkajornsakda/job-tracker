import request from "supertest";

// Route-level test เหล่านี้ทดสอบ validation/middleware ที่ทำงานก่อนแตะ Database
// จึง mock Prisma client ไว้เพื่อให้ทดสอบได้แน่นอนโดยไม่ต้องพึ่งฐานข้อมูลจริง
jest.mock("../utils/prisma", () => ({
  prisma: {
    user: { findUnique: jest.fn(), create: jest.fn() },
    jobApplication: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  },
}));

import { createApp } from "../app";

const app = createApp();

describe("Validation rules", () => {
  describe("POST /api/auth/register", () => {
    it("ปฏิเสธเมื่อไม่กรอกชื่อ", async () => {
      const res = await request(app).post("/api/auth/register").send({
        email: "test@example.com",
        password: "123456",
      });
      expect(res.status).toBe(422);
      expect(res.body.success).toBe(false);
    });

    it("ปฏิเสธเมื่อ email ไม่ถูก format", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "not-an-email",
        password: "123456",
      });
      expect(res.status).toBe(422);
      expect(
        res.body.errors.some((e: any) => e.field === "email")
      ).toBe(true);
    });

    it("ปฏิเสธเมื่อรหัสผ่านสั้นเกินไป", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "123",
      });
      expect(res.status).toBe(422);
    });
  });

  describe("POST /api/auth/login", () => {
    it("ปฏิเสธเมื่อไม่กรอกรหัสผ่าน", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
      });
      expect(res.status).toBe(422);
    });
  });

  describe("Protected routes", () => {
    it("GET /api/jobs ต้องมี Token ไม่เช่นนั้นจะได้ 401", async () => {
      const res = await request(app).get("/api/jobs");
      expect(res.status).toBe(401);
    });

    it("GET /api/dashboard ต้องมี Token ไม่เช่นนั้นจะได้ 401", async () => {
      const res = await request(app).get("/api/dashboard");
      expect(res.status).toBe(401);
    });
  });

  describe("Unknown route", () => {
    it("คืนค่า 404 เมื่อเรียก Route ที่ไม่มีอยู่", async () => {
      const res = await request(app).get("/api/not-exist");
      expect(res.status).toBe(404);
    });
  });
});
