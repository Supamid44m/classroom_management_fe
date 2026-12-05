import { useEffect, useState } from "react";
import { Alert, Table } from "antd";
import type { TableProps } from "antd";
import type { SorterResult } from "antd/es/table/interface";
import type { TableFetcher, TableQuery } from "../types/table";

interface Props<T> extends Omit<TableProps<T>, "dataSource" | "loading" | "pagination" | "onChange"> {
  fetcher: TableFetcher<T>;
  pageSizeOptions?: number[];
  unit?: string;
  defaultPageSize?: number;
  /** เปลี่ยนค่านี้เพื่อสั่งโหลดข้อมูลใหม่ */
  reloadToken?: number;
  /** เงื่อนไขค้นหา — ส่งเป็น state ที่ reference คงที่; เปลี่ยนแล้วกลับไปหน้า 1 */
  filters?: Record<string, unknown>;
}

interface Result<T> {
  key: string;
  rows: T[];
  total: number;
  error: string | null;
}

export default function ServerTable<T extends object>({
  fetcher,
  pageSizeOptions = [5, 10, 20, 50],
  unit = "รายการ",
  defaultPageSize = 10,
  reloadToken = 0,
  filters,
  ...tableProps
}: Props<T>) {
  const [query, setQuery] = useState<TableQuery>({ page: 1, limit: defaultPageSize });
  const [result, setResult] = useState<Result<T> | null>(null);

  // filters เปลี่ยน -> กลับไปหน้า 1 (ปรับ state ระหว่าง render ตามแนวทางของ React)
  const [prevFilters, setPrevFilters] = useState(filters);
  if (filters !== prevFilters) {
    setPrevFilters(filters);
    setQuery((q) => ({ ...q, page: 1 }));
  }

  const key = JSON.stringify([query, filters, reloadToken]);
  const loading = result?.key !== key;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetcher({ ...query, filters });
        if (cancelled) return;
        
        // ลบแถวสุดท้ายของหน้า -> ย้อนไปหน้าสุดท้ายที่ยังมีข้อมูล
        if (res.data.length === 0 && res.meta.total > 0 && query.page > 1) {
          const lastPage = Math.max(1, Math.ceil(res.meta.total / query.limit));
          setQuery((q) => ({ ...q, page: lastPage }));
          return;
        }
        setResult({ key, rows: res.data, total: res.meta.total, error: null });
      } catch (e) {
        console.error("Error fetching table data:", e);
        if (!cancelled) {
          const message = e instanceof Error ? e.message : "Unknown error";
          setResult({ key, rows: [], total: 0, error: message });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };


  }, [key]);

  return (
    <>
      {result?.error && (
        <Alert
          type="error"
          showIcon
          message={`โหลดข้อมูลไม่สำเร็จ: ${result.error}`}
          style={{ marginBottom: 16 }}
        />
      )}
      <Table<T>
        {...tableProps}
        dataSource={result?.rows ?? []}
        loading={loading}
        onChange={(_, __, sorter, { action }) => {
          if (action !== "sort") return;
          const s = sorter as SorterResult<T>;
          setQuery((q) => ({
            page: 1,
            limit: q.limit,
            ...(s.order && (s.columnKey ?? s.field)
              ? { sortBy: String(s.columnKey ?? s.field), order: s.order === "ascend" ? ("asc" as const) : ("desc" as const) }
              : {}),
          }));
        }}
        pagination={{
          current: query.page,
          pageSize: query.limit,
          total: result?.total ?? 0,
          showSizeChanger: true,
          pageSizeOptions,
          showTotal: (t, [from, to]) => `${from}-${to} จาก ${t} ${unit}`,
          onChange: (p, ps) =>
            setQuery((q) => ({ ...q, page: ps !== q.limit ? 1 : p, limit: ps })),
        }}
      />
    </>
  );
}
