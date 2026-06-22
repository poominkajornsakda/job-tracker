import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@example.com",
      password: passwordHash,
    },
  });

  await prisma.jobApplication.createMany({
    data: [
      {
        userId: user.id,
        companyName: "Agoda",
        position: "Frontend Developer",
        jobType: "FullTime",
        location: "Bangkok",
        salary: "60,000 - 80,000",
        source: "LinkedIn",
        jobUrl: "https://www.linkedin.com/jobs",
        status: "Interview",
        appliedDate: new Date("2026-05-01"),
        interviewDate: new Date("2026-06-10"),
        note: "Round 2 interview with the hiring manager",
      },
      {
        userId: user.id,
        companyName: "SCB 10X",
        position: "Backend Developer",
        jobType: "FullTime",
        location: "Bangkok",
        salary: "70,000 - 90,000",
        source: "CompanyWebsite",
        jobUrl: "https://www.scb10x.com/careers",
        status: "Applied",
        appliedDate: new Date("2026-06-01"),
        note: "Applied via the careers page",
      },
      {
        userId: user.id,
        companyName: "Lazada",
        position: "Full Stack Developer",
        jobType: "FullTime",
        location: "Bangkok (Remote)",
        salary: "Negotiable",
        source: "JobsDB",
        status: "Rejected",
        appliedDate: new Date("2026-04-15"),
        note: "Rejected after the technical test",
      },
    ],
  });

  console.log("Seed data created. Demo login: demo@example.com / Password123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
