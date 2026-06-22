import { Card } from "../ui/Card";
import { DashboardSummary } from "../../types";

interface SummaryCardsProps {
  summary: DashboardSummary["summary"];
}

const CARD_CONFIG = [
  { key: "total", label: "ทั้งหมด", accent: "text-ink" },
  { key: "applied", label: "ส่งใบสมัครแล้ว", accent: "text-status-applied" },
  { key: "interview", label: "สัมภาษณ์", accent: "text-status-interview" },
  { key: "offer", label: "ได้รับ Offer", accent: "text-status-offer" },
  { key: "rejected", label: "ถูกปฏิเสธ", accent: "text-status-rejected" },
] as const;

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
      {CARD_CONFIG.map(({ key, label, accent }) => (
        <Card key={key} className="p-4 md:p-5">
          <p className="text-xs font-medium text-slate-ink/50 mb-2">
            {label}
          </p>
          <p className={`font-mono text-3xl font-semibold ${accent}`}>
            {summary[key]}
          </p>
        </Card>
      ))}
    </div>
  );
}
