import { useMemo, useState } from "react";
import { Button, Typography } from "antd";
import type { Classroom } from "../types/classroom";
import { getClassroomColumns } from "../data/component/table/classroomTable";
import { deleteClassroom, getClassrooms } from "../api/classroomApi";
import ServerTable from "../components/ServerTable";

export default function ClassroomPage() {
  const [reloadToken, setReloadToken] = useState(0);

  const columns = useMemo(
    () =>
      getClassroomColumns({
        onDelete: async (record) => {
          await deleteClassroom(record.id);
          setReloadToken((t) => t + 1);
        },
      }),
    [],
  );

  return (
    <>
      <Typography.Title level={3}>รายการห้องเรียน</Typography.Title>
      <Button type="primary" style={{ marginBottom: 16 }}>
        เพิ่มห้องเรียน
      </Button>
      <ServerTable<Classroom>
        rowKey="id"
        columns={columns}
        reloadToken={reloadToken}
        fetcher={({ page, limit, sortBy, order }) => getClassrooms(page, limit, { sortBy, order })}
        unit="ห้อง"
      />
    </>
  );
}
