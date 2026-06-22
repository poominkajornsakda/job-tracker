import { useEffect, useState, useCallback } from "react";
import { Card } from "../components/ui/Card";
import { JobFilters } from "../components/jobs/JobFilters";
import { JobTable } from "../components/jobs/JobTable";
import { JobForm } from "../components/jobs/JobForm";
import { Modal } from "../components/ui/Modal";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { jobService } from "../services/job.service";
import { JobApplication, JobApplicationFormValues } from "../types";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

export function JobListPage() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const debouncedSearch = useDebouncedValue(search);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingJob, setDeletingJob] = useState<JobApplication | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadJobs = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await jobService.list({
        search: debouncedSearch || undefined,
        status,
        limit: 50,
      });
      setJobs(result.items);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, status]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  function openAddForm() {
    setEditingJob(undefined);
    setIsFormOpen(true);
  }

  function openEditForm(job: JobApplication) {
    setEditingJob(job);
    setIsFormOpen(true);
  }

  async function handleSubmit(values: JobApplicationFormValues) {
    setIsSubmitting(true);
    try {
      if (editingJob) {
        await jobService.update(editingJob.id, values);
      } else {
        await jobService.create(values);
      }
      setIsFormOpen(false);
      await loadJobs();
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingJob) return;
    setIsDeleting(true);
    try {
      await jobService.remove(deletingJob.id);
      setDeletingJob(null);
      await loadJobs();
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <JobFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        onAddClick={openAddForm}
      />

      <Card className="p-5">
        {isLoading ? (
          <div className="py-16 text-center text-slate-ink/40 text-sm">
            กำลังโหลดข้อมูล...
          </div>
        ) : (
          <JobTable jobs={jobs} onEdit={openEditForm} onDelete={setDeletingJob} />
        )}
      </Card>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingJob ? "แก้ไขข้อมูลการสมัครงาน" : "เพิ่มข้อมูลการสมัครงาน"}
        size="lg"
      >
        <JobForm
          defaultValues={editingJob}
          onSubmit={handleSubmit}
          onCancel={() => setIsFormOpen(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingJob}
        title="ลบข้อมูลการสมัครงาน"
        description={`คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลการสมัครงานที่ ${deletingJob?.companyName}? การลบไม่สามารถย้อนกลับได้`}
        confirmLabel="ลบข้อมูล"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingJob(null)}
      />
    </div>
  );
}
