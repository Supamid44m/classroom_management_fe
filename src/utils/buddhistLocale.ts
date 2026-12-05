import thTH from "antd/es/locale/th_TH";
import dayjs from "dayjs";

export const buddhistDatePickerLocale = {
  ...thTH.DatePicker!,
  lang: { ...thTH.DatePicker!.lang, yearFormat: "BBBB", cellYearFormat: "BBBB", fieldYearFormat: "BBBB" },
};

/** "2569" / "2,569" -> Dayjs ของปี ค.ศ. นั้น; ข้อมูลเก่าที่ไม่ใช่ตัวเลขปี -> undefined (ให้เลือกใหม่) */
export function beYearToDayjs(v?: string) {
  const year = Number(v?.replace(/[,\s]/g, "")) - 543;
  return Number.isInteger(year) && year > 0 ? dayjs(String(year), "YYYY") : undefined;
}
