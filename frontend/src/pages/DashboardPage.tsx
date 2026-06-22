import { useEffect, useState } from "react";
import { dashboardService } from "../services/dashboard.service";
import { DashboardSummary } from "../types";
import { SummaryCards } from "../components/dashboard/SummaryCards";
import { MonthlyApplicationsChart } from "../components/dashboard/MonthlyApplicationsChart";
import { StatusBreakdownChart } from "../components/dashboard/StatusBreakdownChart";

export function DashboardPage() {
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    dashboardService
      .getSummary()
      .then((result) => {
        if (mounted) setData(result);
      })
      .catch(() => {
        if (mounted) setError("ไม่สามารถโหลดข้อมูล Dashboard ได้");
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (isLoading) {
    return <div className="text-slate-ink/40 text-sm">กำลังโหลดข้อมูล...</div>;
  }

  if (error || !data) {
    return <div className="text-status-rejected text-sm">{error}</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <SummaryCards summary={data.summary} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MonthlyApplicationsChart data={data.monthlyApplications} />
        <StatusBreakdownChart data={data.statusBreakdown} />
      </div>
    </div>
  );
}
