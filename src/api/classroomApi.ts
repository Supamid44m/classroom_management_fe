import axiosInstance from "./axiosInstance";
import type { Classroom } from "../types/classroom";
import type { PaginatedResponse } from "../types/pagination";

export async function getClassrooms(page: number, limit: number) {
  const res = await axiosInstance.get<PaginatedResponse<Classroom>>("/classroom", {
    params: { page, limit },
  });
  return res.data;
}
