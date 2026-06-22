import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { JobApplication } from "../../types";
import { StatusBadge } from "../ui/StatusBadge";

interface JobTableProps {
  jobs: JobApplication[];
  onEdit: (job: JobApplication) => void;
  onDelete: (job: JobApplication) => void;
}

function formatDate(value?: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("th-TH", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function JobTable({ jobs, onEdit, onDelete }: JobTableProps) {
  const navigate = useNavigate();

  if (jobs.length === 0) {
    return (
      <div className="py-16 text-center text-slate-ink/40 text-sm">
        ยังไม่มีข้อมูลการสมัครงาน ลองเพิ่มรายการแรกของคุณ
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs font-medium text-slate-ink/50 border-b border-black/5">
            <th className="py-3 pr-4 font-medium">Company</th>
            <th className="py-3 pr-4 font-medium">Position</th>
            <th className="py-3 pr-4 font-medium">Status</th>
            <th className="py-3 pr-4 font-medium hidden md:table-cell">Source</th>
            <th className="py-3 pr-4 font-medium hidden sm:table-cell">Apply Date</th>
            <th className="py-3 pr-4 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr
              key={job.id}
              className="border-b border-black/5 hover:bg-black/[0.02] cursor-pointer"
              onClick={() => navigate(`/applications/${job.id}`)}
            >
              <td className="py-3.5 pr-4 font-medium text-ink">
                {job.companyName}
              </td>
              <td className="py-3.5 pr-4 text-slate-ink/80">{job.position}</td>
              <td className="py-3.5 pr-4">
                <StatusBadge status={job.status} />
              </td>
              <td className="py-3.5 pr-4 text-slate-ink/60 hidden md:table-cell">
                {job.source || "—"}
              </td>
              <td className="py-3.5 pr-4 text-slate-ink/60 font-mono text-xs hidden sm:table-cell">
                {formatDate(job.appliedDate)}
              </td>
              <td className="py-3.5 pr-4 text-right">
                <div className="flex justify-end gap-1.5">
                  <button
                    aria-label="แก้ไข"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(job);
                    }}
                    className="p-1.5 rounded-lg hover:bg-black/5 text-slate-ink/60"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    aria-label="ลบ"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(job);
                    }}
                    className="p-1.5 rounded-lg hover:bg-status-rejected/10 text-status-rejected"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
