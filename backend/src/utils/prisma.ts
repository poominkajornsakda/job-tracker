import { PrismaClient } from "@prisma/client";

// ใช้ Singleton Pattern เพื่อไม่ให้สร้าง PrismaClient ใหม่ทุกครั้งที่ import
// (สำคัญมากตอน dev ที่มี hot-reload บ่อย ๆ)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
