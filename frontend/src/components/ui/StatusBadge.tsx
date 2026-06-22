import { ApplicationStatus } from "../../types";

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  Applied: "bg-status-applied/10 text-status-applied border-status-applied/30",
  Screening:
    "bg-status-screening/10 text-status-screening border-status-screening/30",
  Interview:
    "bg-status-interview/10 text-status-interview border-status-interview/30",
  Offer: "bg-status-offer/10 text-status-offer border-status-offer/30",
  Rejected:
    "bg-status-rejected/10 text-status-rejected border-status-rejected/30",
};

export const STATUS_LABEL_TH: Record<ApplicationStatus, string> = {
  Applied: "ส่งใบสมัครแล้ว",
  Screening: "คัดกรองเรซูเม่",
  Interview: "สัมภาษณ์",
  Offer: "ได้รับ Offer",
  Rejected: "ถูกปฏิเสธ",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABEL_TH[status]}
    </span>
  );
}
