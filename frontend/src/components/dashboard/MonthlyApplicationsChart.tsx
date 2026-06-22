import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card } from "../ui/Card";

interface MonthlyChartProps {
  data: { month: string; count: number }[];
}

function formatMonth(value: string) {
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("th-TH", { month: "short" });
}

export function MonthlyApplicationsChart({ data }: MonthlyChartProps) {
  const chartData = data.map((d) => ({ ...d, label: formatMonth(d.month) }));

  return (
    <Card className="p-5">
      <h3 className="font-display font-semibold text-sm text-ink mb-4">
        จำนวนการสมัครงานรายเดือน
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={chartData} margin={{ left: -20 }}>
          <CartesianGrid vertical={false} stroke="rgba(20,33,61,0.06)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "#2B2D42" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#2B2D42" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(20,33,61,0.04)" }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid rgba(20,33,61,0.08)",
              fontSize: 13,
            }}
          />
          <Bar dataKey="count" fill="#E3B23C" radius={[6, 6, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
