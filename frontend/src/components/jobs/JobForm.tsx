import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Input, Select, TextArea } from "../ui/FormFields";
import { Button } from "../ui/Button";
import { JobApplication, JobApplicationFormValues } from "../../types";

const STATUS_OPTIONS = [
  { value: "Applied", label: "ส่งใบสมัครแล้ว (Applied)" },
  { value: "Screening", label: "คัดกรองเรซูเม่ (Screening)" },
  { value: "Interview", label: "สัมภาษณ์ (Interview)" },
  { value: "Offer", label: "ได้รับ Offer" },
  { value: "Rejected", label: "ถูกปฏิเสธ (Rejected)" },
];

const JOB_TYPE_OPTIONS = [
  { value: "FullTime", label: "Full-time" },
  { value: "PartTime", label: "Part-time" },
  { value: "Internship", label: "Internship" },
  { value: "Contract", label: "Contract" },
  { value: "Remote", label: "Remote" },
];

const SOURCE_OPTIONS = [
  { value: "LinkedIn", label: "LinkedIn" },
  { value: "JobsDB", label: "JobsDB" },
  { value: "JobThai", label: "JobThai" },
  { value: "CompanyWebsite", label: "Company Website" },
  { value: "Other", label: "อื่น ๆ" },
];

function toDateInputValue(value?: string | null) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

interface JobFormProps {
  defaultValues?: JobApplication;
  onSubmit: (values: JobApplicationFormValues) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function JobForm({
  defaultValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: JobFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JobApplicationFormValues>({
    defaultValues: {
      companyName: "",
      position: "",
      jobType: "",
      location: "",
      salary: "",
      source: "",
      jobUrl: "",
      status: "Applied",
      appliedDate: "",
      interviewDate: "",
      note: "",
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        companyName: defaultValues.companyName,
        position: defaultValues.position,
        jobType: defaultValues.jobType || "",
        location: defaultValues.location || "",
        salary: defaultValues.salary || "",
        source: defaultValues.source || "",
        jobUrl: defaultValues.jobUrl || "",
        status: defaultValues.status,
        appliedDate: toDateInputValue(defaultValues.appliedDate),
        interviewDate: toDateInputValue(defaultValues.interviewDate),
        note: defaultValues.note || "",
      });
    }
  }, [defaultValues, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="ชื่อบริษัท"
          required
          placeholder="เช่น Agoda"
          error={errors.companyName?.message}
          {...register("companyName", { required: "กรุณากรอกชื่อบริษัท" })}
        />
        <Input
          label="ตำแหน่งงาน"
          required
          placeholder="เช่น Frontend Developer"
          error={errors.position?.message}
          {...register("position", { required: "กรุณากรอกตำแหน่งงาน" })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="ประเภทงาน"
          placeholder="เลือกประเภทงาน"
          options={JOB_TYPE_OPTIONS}
          {...register("jobType")}
        />
        <Input label="สถานที่ทำงาน" placeholder="เช่น Bangkok" {...register("location")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="เงินเดือน" placeholder="เช่น 40,000 - 50,000" {...register("salary")} />
        <Select
          label="แหล่งที่มา"
          placeholder="เลือกแหล่งที่มา"
          options={SOURCE_OPTIONS}
          {...register("source")}
        />
      </div>

      <Input
        label="Job URL"
        placeholder="https://..."
        error={errors.jobUrl?.message}
        {...register("jobUrl", {
          validate: (value) => {
            if (!value) return true;
            try {
              new URL(value);
              return true;
            } catch {
              return "รูปแบบ URL ไม่ถูกต้อง";
            }
          },
        })}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          label="สถานะ"
          required
          options={STATUS_OPTIONS}
          {...register("status", { required: true })}
        />
        <Input
          type="date"
          label="วันที่สมัคร"
          {...register("appliedDate")}
        />
        <Input
          type="date"
          label="วันที่สัมภาษณ์"
          {...register("interviewDate")}
        />
      </div>

      <TextArea
        label="บันทึกเพิ่มเติม"
        rows={3}
        placeholder="รายละเอียดเพิ่มเติม เช่น ผู้ติดต่อ, ข้อมูลรอบสัมภาษณ์"
        {...register("note")}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          ยกเลิก
        </Button>
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          บันทึกข้อมูล
        </Button>
      </div>
    </form>
  );
}
