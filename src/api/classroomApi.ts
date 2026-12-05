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

export interface CreateClassroomPayload {
  roomNo: number;
  roomName: string;
  academicYear: string;
  gradeLevelId: number;
  homeroomTeacherId: number;
}

export type UpdateClassroomPayload = Partial<CreateClassroomPayload>;

export async function createClassroom(payload: CreateClassroomPayload) {
  const res = await axiosInstance.post<Classroom>("/classroom", payload);
  return res.data;
}

export async function updateClassroom(id: number, payload: UpdateClassroomPayload) {
  const res = await axiosInstance.patch<Classroom>(`/classroom/${id}`, payload);
  return res.data;
}
