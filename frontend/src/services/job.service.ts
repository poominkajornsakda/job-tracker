import { api } from "./api";
import {
  ApiResponse,
  JobApplication,
  JobApplicationFormValues,
  PaginatedJobs,
} from "../types";

interface ListParams {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export const jobService = {
  async list(params: ListParams = {}) {
    const res = await api.get<ApiResponse<PaginatedJobs>>("/jobs", {
      params,
    });
    return res.data.data;
  },

  async getById(id: string) {
    const res = await api.get<ApiResponse<JobApplication>>(`/jobs/${id}`);
    return res.data.data;
  },

  async create(input: JobApplicationFormValues) {
    const res = await api.post<ApiResponse<JobApplication>>("/jobs", input);
    return res.data.data;
  },

  async update(id: string, input: Partial<JobApplicationFormValues>) {
    const res = await api.put<ApiResponse<JobApplication>>(
      `/jobs/${id}`,
      input
    );
    return res.data.data;
  },

  async remove(id: string) {
    await api.delete(`/jobs/${id}`);
  },
};
