import axiosInstance from "./axiosInstance";
import type { Student } from "../types/student";
import type { PaginatedResponse } from "../types/pagination";
import type { TableSort } from "../types/table";

export interface StudentFilter {
  studentCode?: string;
  /** ชื่อหรือนามสกุล */
  name?: string;
  gradeLevelId?: number;
}

export async function getStudents(
  page: number,
  limit: number,
  options: StudentFilter & TableSort = {},
) {
  const res = await axiosInstance.get<PaginatedResponse<Student>>("/student", {
    params: { page, limit, ...options },
  });
  return res.data;
}

export interface StudentPayload {
  studentCode: string;
  prefixId: number;
  firstName: string;
  lastName: string;
  genderId: number;
  /** YYYY-MM-DD */
  birthDate: string;
  gradeLevelId: number;
}

export async function createStudent(payload: StudentPayload) {
  const res = await axiosInstance.post<Student>("/student", payload);
  return res.data;
}

export async function updateStudent(id: number, payload: Partial<StudentPayload>) {
  const res = await axiosInstance.patch<Student>(`/student/${id}`, payload);
  return res.data;
}

export async function deleteStudent(id: number) {
  await axiosInstance.delete(`/student/${id}`);
}
