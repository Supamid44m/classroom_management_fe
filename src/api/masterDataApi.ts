import axiosInstance from "./axiosInstance";
import type { MasterDataItem } from "../types/masterdata";

export async function getTeachers() {
  const res = await axiosInstance.get<MasterDataItem[]>("/master-data/teachers");
  return res.data;
}

export async function getStudents() {
  const res = await axiosInstance.get<MasterDataItem[]>("/master-data/students");
  return res.data;
}

export function toSelectOptions(items: MasterDataItem[]) {
  return items.map((i) => ({
    value: i.id,
    label: `${i.prefixName} ${i.firstName} ${i.lastName}`.trim(),
  }));
}
