import { isAxiosError } from "axios";

/** ข้อความ error จาก backend ในรูป ": ข้อความ" (ว่างถ้าไม่มี) สำหรับต่อท้ายข้อความแจ้งเตือน */
export function errorDetail(e: unknown): string {
  const detail = isAxiosError(e) ? e.response?.data?.message : undefined;
  return detail ? `: ${[detail].flat().join(", ")}` : "";
}
