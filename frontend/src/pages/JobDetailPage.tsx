import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { JobForm } from "../components/jobs/JobForm";
import { StatusPipeline } from "../components/jobs/StatusPipeline";
import { jobService } from "../services/job.service";
import { JobApplication, JobApplicationFormValues } from "../types";

function formatDate(value?: string | null) {
  if (!value) return "ไม่ระบุ";
  return new Date(value).toLocaleDateString("th-TH", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const DETAIL_FIELDS: { key: keyof JobApplication; label: string }[] = [
  { key: "jobType", label: "ประเภทงาน" },
  { key: "location", label: "สถานที่ทำงาน" },
  { key: "salary", label: "เงินเดือน" },
  { key: "source", label: "แหล่งที่มา" },
];

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [job, setJob] = useState<JobApplication | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function loadJob() {
    if (!id) return;
    setIsLoading(true);
    try {
      const result = await jobService.getById(id);
      setJob(result);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadJob();
  }, [id]);

  async function handleSubmit(values: JobApplicationFormValues) {
    if (!id) return;
    setIsSubmitting(true);
    try {
      await jobService.update(id, values);
      setIsFormOpen(false);
      await loadJob();
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!id) return;
    setIsDeleting(true);
    try {
      await jobService.remove(id);
      navigate("/applications");
    } finally {
      setIsDeleting(false);
    }
  }

  if (isLoading) {
    return <div className="text-slate-ink/40 text-sm">กำลังโหลดข้อมูล...</div>;
  }

  if (!job) {
    return <div className="text-status-rejected text-sm">ไม่พบข้อมูลการสมัครงานนี้</div>;
  }

  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <button
        onClick={() => navigate("/applications")}
        className="flex items-center gap-1.5 text-sm text-slate-ink/60 hover:text-ink"
      >
        <ArrowLeft size={16} />
        กลับไปหน้ารายการ
      </button>

      <Card className="p-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-semibold text-xl text-ink">
              {job.position}
            </h2>
            <p className="text-slate-ink/60">{job.companyName}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="ghost" onClick={() => setIsFormOpen(true)}>
              <Pencil size={15} />
              แก้ไข
            </Button>
            <Button variant="danger" onClick={() => setIsDeleteOpen(true)}>
              <Trash2 size={15} />
              ลบ
            </Button>
          </div>
        </div>

        <div className="border-y border-black/5 py-5 mb-6">
          <StatusPipeline status={job.status} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-6">
          {DETAIL_FIELDS.map(({ key, label }) => (
            <div key={key}>
              <p className="text-xs text-slate-ink/40 mb-1">{label}</p>
              <p className="text-sm font-medium text-slate-ink">
                {(job[key] as string) || "ไม่ระบุ"}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5 mb-6">
          <div>
            <p className="text-xs text-slate-ink/40 mb-1">วันที่สมัคร</p>
            <p className="text-sm font-medium font-mono text-slate-ink">
              {formatDate(job.appliedDate)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-ink/40 mb-1">วันที่สัมภาษณ์</p>
            <p className="text-sm font-medium font-mono text-slate-ink">
              {formatDate(job.interviewDate)}
            </p>
          </div>
        </div>

        {job.jobUrl && (
          <a
            href={job.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ink font-medium hover:text-gold-dark mb-6"
          >
            ดูประกาศงานต้นฉบับ
            <ExternalLink size={14} />
          </a>
        )}

        {job.note && (
          <div className="bg-paper rounded-xl p-4">
            <p className="text-xs text-slate-ink/40 mb-1.5">บันทึกเพิ่มเติม</p>
            <p className="text-sm text-slate-ink/80 whitespace-pre-wrap">
              {job.note}
            </p>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="แก้ไขข้อมูลการสมัครงาน"
        size="lg"
      >
        <JobForm
          defaultValues={job}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="ลบข้อมูลการสมัครงาน"
        description={`คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลการสมัครงานที่ ${job.companyName}? การลบไม่สามารถย้อนกลับได้`}
        confirmLabel="ลบข้อมูล"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </div>
  );
}
