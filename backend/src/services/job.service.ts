import { prisma } from "../utils/prisma";
import { AppError } from "../utils/AppError";

interface JobInput {
  companyName: string;
  position: string;
  jobType?: string;
  location?: string;
  salary?: string;
  source?: string;
  jobUrl?: string;
  status?: string;
  appliedDate?: string;
  interviewDate?: string;
  note?: string;
}

interface ListQuery {
  search?: string;
  status?: string;
  page?: string;
  limit?: string;
}

function toDate(value?: string) {
  return value ? new Date(value) : undefined;
}

export const jobService = {
  async list(userId: string, query: ListQuery) {
    const page = Math.max(parseInt(query.page || "1", 10), 1);
    const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);

    const where: any = { userId };

    if (query.status && query.status !== "All") {
      where.status = query.status;
    }

    if (query.search) {
      where.OR = [
        { companyName: { contains: query.search, mode: "insensitive" } },
        { position: { contains: query.search, mode: "insensitive" } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.jobApplication.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.jobApplication.count({ where }),
    ]);

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getById(userId: string, id: string) {
    const job = await prisma.jobApplication.findFirst({
      where: { id, userId },
    });

    if (!job) {
      throw new AppError("ไม่พบข้อมูลการสมัครงานนี้", 404);
    }

    return job;
  },

  async create(userId: string, input: JobInput) {
    return prisma.jobApplication.create({
      data: {
        userId,
        companyName: input.companyName,
        position: input.position,
        jobType: (input.jobType as any) || undefined,
        location: input.location,
        salary: input.salary,
        source: (input.source as any) || undefined,
        jobUrl: input.jobUrl,
        status: (input.status as any) || "Applied",
        appliedDate: toDate(input.appliedDate),
        interviewDate: toDate(input.interviewDate),
        note: input.note,
      },
    });
  },

  async update(userId: string, id: string, input: Partial<JobInput>) {
    // ตรวจสอบก่อนว่ามีข้อมูลนี้และเป็นของ user คนนี้จริง
    await this.getById(userId, id);

    return prisma.jobApplication.update({
      where: { id },
      data: {
        ...(input.companyName !== undefined && { companyName: input.companyName }),
        ...(input.position !== undefined && { position: input.position }),
        ...(input.jobType !== undefined && { jobType: input.jobType as any }),
        ...(input.location !== undefined && { location: input.location }),
        ...(input.salary !== undefined && { salary: input.salary }),
        ...(input.source !== undefined && { source: input.source as any }),
        ...(input.jobUrl !== undefined && { jobUrl: input.jobUrl }),
        ...(input.status !== undefined && { status: input.status as any }),
        ...(input.appliedDate !== undefined && { appliedDate: toDate(input.appliedDate) }),
        ...(input.interviewDate !== undefined && { interviewDate: toDate(input.interviewDate) }),
        ...(input.note !== undefined && { note: input.note }),
      },
    });
  },

  async remove(userId: string, id: string) {
    await this.getById(userId, id);
    await prisma.jobApplication.delete({ where: { id } });
  },
};
