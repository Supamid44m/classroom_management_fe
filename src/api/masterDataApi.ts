import axiosInstance from "./axiosInstance";
import type { Gender, GradeLevel, MasterDataItem, Prefix } from "../types/masterdata";

export async function getTeachers() {
  const res = await axiosInstance.get<MasterDataItem[]>("/master-data/teachers");
  return res.data;
}

export async function getStudents() {
  const res = await axiosInstance.get<MasterDataItem[]>("/master-data/students");
  return res.data;
}

export async function getGradeLevels() {
  const res = await axiosInstance.get<GradeLevel[]>("/master-data/grade-levels");
  return res.data;
}

export async function getGenders() {
  const res = await axiosInstance.get<Gender[]>("/master-data/genders");
  return res.data;
}

export async function getPrefixes() {
  const res = await axiosInstance.get<Prefix[]>("/master-data/prefixes");
  return res.data;
}

export function toGradeLevelOptions(items: GradeLevel[]) {
  return items.map((i) => ({ value: i.id, label: i.fullName }));
}

export function toSelectOptions(items: MasterDataItem[]) {
  return items.map((i) => ({
    value: i.id,
    label: `${i.prefixName} ${i.firstName} ${i.lastName}`.trim(),
  }));
}
