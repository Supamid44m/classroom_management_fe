import type { ColumnsType } from "antd/es/table";
import type { Classroom } from "../../../types/classroom";
import TableActions from "../../../components/TableActions";

interface Options {
  onDelete: (record: Classroom) => Promise<void> | void;
}

const sortable: Pick<ColumnsType<Classroom>[number], "sorter" | "sortDirections"> = {
  sorter: true,
  sortDirections: ["ascend", "descend"],
};

export function getClassroomColumns({ onDelete }: Options): ColumnsType<Classroom> {
  return [
    { title: "หมายเลขห้องเรียน", dataIndex: "roomNumber", ...sortable },
    { title: "ห้องเรียน", dataIndex: "roomName", ...sortable },
    { title: "ปีการศึกษา", dataIndex: "academicYear", ...sortable },
    { title: "ครูประจำชั้น", dataIndex: "homeroomTeacher", ...sortable },
    {
      title: "Action",
      key: "operation",
      fixed: "end",
      width: 160,
      render: (_, record) => (
        <TableActions
          deleteDescription={`ต้องการลบห้อง ${record.roomName} ใช่หรือไม่?`}
          onDelete={() => onDelete(record)}
        />
      ),
    },
  ];
}
