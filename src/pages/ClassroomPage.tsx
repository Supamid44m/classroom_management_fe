import { useEffect, useState } from "react";
import { Alert, Table, Typography } from "antd";
import type { Classroom } from "../types/classroom";
import classroomColumns from "../data/component/table/classroomTable";
import { getClassrooms } from "../api/classroomApi";

interface Result {
  key: string;
  rows: Classroom[];
  total: number;
  error: string | null;
}

export default function ClassroomPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [result, setResult] = useState<Result | null>(null);

  const key = `${page}:${pageSize}`;
  const loading = result?.key !== key;

  useEffect(() => {
    let cancelled = false;

    async function fetchClassrooms() {
      try {
        const res = await getClassrooms(page, pageSize);
        if (!cancelled) {
          setResult({ key, rows: res.data, total: res.meta.total, error: null });
        }
      } catch (e) {
        console.error("Error fetching classrooms:", e);
        if (!cancelled) {
          const message = e instanceof Error ? e.message : "Unknown error";
          setResult({ key, rows: [], total: 0, error: message });
        }
      }
    }

    fetchClassrooms();

    return () => {
      cancelled = true;
    };
  }, [page, pageSize, key]);

  const rows = result?.rows ?? [];
  const total = result?.total ?? 0;
  const error = result?.error;

  return (
    <>
      <Typography.Title level={3}>รายการห้องเรียน</Typography.Title>
      {error && (
        <Alert
          type="error"
          showIcon
          message={`โหลดข้อมูลไม่สำเร็จ: ${error}`}
          style={{ marginBottom: 16 }}
        />
      )}
      <Table<Classroom>
        rowKey="roomNumber"
        columns={classroomColumns}
        dataSource={rows}
        loading={loading}
        pagination={{
          current: page,
          pageSize,
          total,
          showSizeChanger: true,
          pageSizeOptions: [5, 10, 20, 50],
          showTotal: (t, [from, to]) => `${from}-${to} จาก ${t} ห้อง`,
          onChange: (p, ps) => {
            setPage(ps !== pageSize ? 1 : p);
            setPageSize(ps);
          },
        }}
      />
    </>
  );
}
