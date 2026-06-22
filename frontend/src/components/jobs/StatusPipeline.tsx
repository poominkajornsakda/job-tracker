import { ApplicationStatus } from "../../types";
import { STATUS_LABEL_TH } from "../ui/StatusBadge";
import { Check, X } from "lucide-react";

const PIPELINE: ApplicationStatus[] = [
  "Applied",
  "Screening",
  "Interview",
  "Offer",
];

const STEP_COLOR: Record<ApplicationStatus, string> = {
  Applied: "#6B7280",
  Screening: "#C9892B",
  Interview: "#3B6E9E",
  Offer: "#2F855A",
  Rejected: "#B0413E",
};

interface StatusPipelineProps {
  status: ApplicationStatus;
}

/**
 * แสดง "เส้นทาง" ของใบสมัครงานนี้ตั้งแต่ Applied จนถึง Offer
 * ถ้าสถานะเป็น Rejected จะแสดงจุดที่ถูกตัดออกจากกระบวนการ
 */
export function StatusPipeline({ status }: StatusPipelineProps) {
  const isRejected = status === "Rejected";
  const currentIndex = isRejected
    ? PIPELINE.length
    : PIPELINE.indexOf(status);

  return (
    <div className="w-full overflow-x-auto py-2">
      <div className="flex items-center min-w-[480px]">
        {PIPELINE.map((step, index) => {
          const isComplete = index < currentIndex || (index === currentIndex && !isRejected);
          const isCurrent = index === currentIndex && !isRejected;

          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 transition-colors"
                  style={{
                    backgroundColor: isComplete ? STEP_COLOR[step] : "transparent",
                    borderColor: isComplete ? STEP_COLOR[step] : "rgba(20,33,61,0.15)",
                    color: isComplete ? "white" : "rgba(20,33,61,0.4)",
                    boxShadow: isCurrent ? `0 0 0 4px ${STEP_COLOR[step]}22` : undefined,
                  }}
                >
                  {isComplete ? <Check size={16} /> : index + 1}
                </div>
                <span
                  className={`text-xs font-medium whitespace-nowrap ${
                    isComplete ? "text-slate-ink" : "text-slate-ink/40"
                  }`}
                >
                  {STATUS_LABEL_TH[step]}
                </span>
              </div>
              {index < PIPELINE.length - 1 && (
                <div
                  className="flex-1 h-0.5 mx-2 mb-5 rounded"
                  style={{
                    backgroundColor:
                      index < currentIndex ? STEP_COLOR[step] : "rgba(20,33,61,0.1)",
                  }}
                />
              )}
            </div>
          );
        })}

        {isRejected && (
          <div className="flex flex-col items-center gap-2 ml-2">
            <div
              className="h-9 w-9 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: STEP_COLOR.Rejected }}
            >
              <X size={16} />
            </div>
            <span className="text-xs font-medium text-status-rejected whitespace-nowrap">
              ถูกปฏิเสธ
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
