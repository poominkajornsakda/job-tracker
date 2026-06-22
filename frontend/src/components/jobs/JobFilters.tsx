import { Search, Plus } from "lucide-react";
import { Button } from "../ui/Button";

const STATUS_FILTERS = ["All", "Applied", "Screening", "Interview", "Offer", "Rejected"];

const STATUS_FILTER_LABEL_TH: Record<string, string> = {
  All: "ทั้งหมด",
  Applied: "ส่งใบสมัครแล้ว",
  Screening: "คัดกรอง",
  Interview: "สัมภาษณ์",
  Offer: "Offer",
  Rejected: "ถูกปฏิเสธ",
};

interface JobFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  onAddClick: () => void;
}

export function JobFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  onAddClick,
}: JobFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-ink/40"
          />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาบริษัทหรือตำแหน่ง..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-black/10 bg-white text-sm outline-none focus:border-ink"
          />
        </div>

        <Button variant="secondary" onClick={onAddClick} className="w-full sm:w-auto">
          <Plus size={16} />
          เพิ่มข้อมูลการสมัครงาน
        </Button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => onStatusChange(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors ${
              status === s
                ? "bg-ink text-white border-ink"
                : "bg-white text-slate-ink/60 border-black/10 hover:border-ink/30"
            }`}
          >
            {STATUS_FILTER_LABEL_TH[s]}
          </button>
        ))}
      </div>
    </div>
  );
}
