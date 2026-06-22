export type ApplicationStatus =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Offer"
  | "Rejected";

export type JobSource =
  | "LinkedIn"
  | "JobsDB"
  | "JobThai"
  | "CompanyWebsite"
  | "Other";

export type JobType =
  | "FullTime"
  | "PartTime"
  | "Internship"
  | "Contract"
  | "Remote";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  companyName: string;
  position: string;
  jobType?: JobType | null;
  location?: string | null;
  salary?: string | null;
  source?: JobSource | null;
  jobUrl?: string | null;
  status: ApplicationStatus;
  appliedDate?: string | null;
  interviewDate?: string | null;
  note?: string | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface JobApplicationFormValues {
  companyName: string;
  position: string;
  jobType?: JobType | "";
  location?: string;
  salary?: string;
  source?: JobSource | "";
  jobUrl?: string;
  status: ApplicationStatus;
  appliedDate?: string;
  interviewDate?: string;
  note?: string;
}

export interface PaginatedJobs {
  items: JobApplication[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DashboardSummary {
  summary: {
    total: number;
    applied: number;
    screening: number;
    interview: number;
    offer: number;
    rejected: number;
  };
  monthlyApplications: { month: string; count: number }[];
  statusBreakdown: { status: ApplicationStatus; count: number }[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
