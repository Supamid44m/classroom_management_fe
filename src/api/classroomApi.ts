import axiosInstance from "./axiosInstance";
import type { Classroom } from "../types/classroom";
import type { PaginatedResponse } from "../types/pagination";

export interface ClassroomSort {
  sortBy?: string;
  order?: "asc" | "desc";
}

export async function getClassrooms(page: number, limit: number, sort: ClassroomSort = {}) {
  const res = await axiosInstance.get<PaginatedResponse<Classroom>>("/classroom", {
    params: { page, limit, ...sort },
  });
  return res.data;
}

export async function deleteClassroom(id: number) {
  await axiosInstance.delete(`/classroom/${id}`);
}
