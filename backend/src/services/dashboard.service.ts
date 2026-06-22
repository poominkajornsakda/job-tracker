import { prisma } from "../utils/prisma";

const STATUS_LIST = ["Applied", "Screening", "Interview", "Offer", "Rejected"] as const;

export const dashboardService = {
  async getSummary(userId: string) {
    const all = await prisma.jobApplication.findMany({
      where: { userId },
      select: { status: true, appliedDate: true, createdAt: true },
    });

    // Card Summary: นับจำนวนตาม status
    const statusCount: Record<string, number> = {
      Applied: 0,
      Screening: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    for (const job of all) {
      statusCount[job.status] = (statusCount[job.status] || 0) + 1;
    }

    // กราฟ: จำนวนการสมัครงานแต่ละเดือน (ย้อนหลัง 6 เดือน)
    const monthlyMap = new Map<string, number>();
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      monthlyMap.set(key, 0);
    }

    for (const job of all) {
      const date = job.appliedDate || job.createdAt;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      if (monthlyMap.has(key)) {
        monthlyMap.set(key, (monthlyMap.get(key) || 0) + 1);
      }
    }

    const monthlyApplications = Array.from(monthlyMap.entries()).map(
      ([month, count]) => ({ month, count })
    );

    const statusBreakdown = STATUS_LIST.map((status) => ({
      status,
      count: statusCount[status],
    }));

    return {
      summary: {
        total: all.length,
        applied: statusCount.Applied,
        screening: statusCount.Screening,
        interview: statusCount.Interview,
        offer: statusCount.Offer,
        rejected: statusCount.Rejected,
      },
      monthlyApplications,
      statusBreakdown,
    };
  },
};
