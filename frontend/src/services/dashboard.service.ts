import { api } from "./api";
import { ApiResponse, DashboardSummary } from "../types";

export const dashboardService = {
  async getSummary() {
    const res = await api.get<ApiResponse<DashboardSummary>>("/dashboard");
    return res.data.data;
  },
};
