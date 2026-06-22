import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "../ui/Card";
import { ApplicationStatus } from "../../types";
import { STATUS_LABEL_TH } from "../ui/StatusBadge";

interface StatusBreakdownChartProps {
  data: { status: ApplicationStatus; count: number }[];
}

const COLORS: Record<ApplicationStatus, string> = {
  Applied: "#6B7280",
  Screening: "#C9892B",
  Interview: "#3B6E9E",
  Offer: "#2F855A",
  Rejected: "#B0413E",
};

export function StatusBreakdownChart({ data }: StatusBreakdownChartProps) {
  const chartData = data
    .filter((d) => d.count > 0)
    .map((d) => ({ name: STATUS_LABEL_TH[d.status], value: d.count, status: d.status }));

  return (
    <Card className="p-5">
      <h3 className="font-display font-semibold text-sm text-ink mb-4">
        สัดส่วนตามสถานะ
      </h3>
      {chartData.length === 0 ? (
        <div className="h-[240px] flex items-center justify-center text-sm text-slate-ink/40">
          ยังไม่มีข้อมูล
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
            >
              {chartData.map((entry) => (
                <Cell key={entry.status} fill={COLORS[entry.status]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid rgba(20,33,61,0.08)",
                fontSize: 13,
              }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12 }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
