import { useEffect, useState } from "react";
import { getTeachers, toSelectOptions } from "../api/masterDataApi";

export interface Option {
  value: number;
  label: string;
}

/** โหลดรายชื่อครูจาก master data ตอน component mount */
export default function useTeacherOptions() {
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const items = await getTeachers();
        if (!cancelled) setOptions(toSelectOptions(items));
      } catch (e) {
        console.error("Error fetching teachers:", e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { options, loading };
}
