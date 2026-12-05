import axiosInstance from "./axiosInstance";
import type { Classroom, ClassroomStudents } from "../types/classroom";
import type { MasterDataItem } from "../types/masterdata";
import type { PaginatedResponse } from "../types/pagination";

export interface ClassroomSort {
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface ClassroomFilter {
  roomNumber?: number;
  roomName?: string;
  /** id ของครูประจำชั้น */
  homeroomTeacher?: number;
}

export async function getClassrooms(
  page: number,
  limit: number,
  options: ClassroomSort & ClassroomFilter = {},
) {
  const res = await axiosInstance.get<PaginatedResponse<Classroom>>("/classroom", {
    params: { page, limit, ...options },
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

export async function getClassroomStudents(classroomId: number) {
  const res = await axiosInstance.get<ClassroomStudents>(`/classroom/${classroomId}/student`);
  return res.data;
}

/** นักเรียนที่เพิ่มเข้าห้องนี้ได้: ระดับชั้นตรงกับห้อง และยังไม่มีห้องในปีการศึกษานั้น */
export async function getAvailableStudents(classroomId: number) {
  const res = await axiosInstance.get<MasterDataItem[]>(`/classroom/${classroomId}/available-students`);
  return res.data;
}

export async function addStudentToClassroom(classroomId: number, studentId: number) {
  await axiosInstance.post(`/classroom/${classroomId}/add-student`, { studentId });
}

export async function removeStudentFromClassroom(classroomId: number, studentId: number) {
  await axiosInstance.post(`/classroom/${classroomId}/remove-student`, { studentId });
}
