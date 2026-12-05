import { useEffect, useState } from "react";
import { getGenders, getGradeLevels, getPrefixes, toGradeLevelOptions } from "../api/masterDataApi";
import type { Option } from "./useTeacherOptions";

export interface PrefixOption extends Option {
  genderId: number;
}

export default function useStudentMasterData() {
  const [data, setData] = useState<{
    genders: Option[];
    prefixes: PrefixOption[];
    gradeLevels: Option[];
  }>({ genders: [], prefixes: [], gradeLevels: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [genders, prefixes, gradeLevels] = await Promise.all([
          getGenders(),
          getPrefixes(),
          getGradeLevels(),
        ]);
        if (cancelled) return;
        setData({
          genders: genders.map((g) => ({ value: g.id, label: g.name })),
          prefixes: prefixes.map((p) => ({ value: p.id, label: p.name, genderId: p.genderId })),
          gradeLevels: toGradeLevelOptions(gradeLevels),
        });
      } catch (e) {
        console.error("Error fetching student master data:", e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { ...data, loading };
}
