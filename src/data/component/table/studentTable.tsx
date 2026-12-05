import type { ColumnsType } from "antd/es/table";
import type { Student } from "../../../types/studenet";
import TableActions from "../../../components/TableActions";

const sortable: Pick<ColumnsType<Student>[number], "sorter" | "sortDirections"> = {
  sorter: true,
  sortDirections: ["ascend", "descend"],
};

interface Options {
  onDelete: (record: Student) => Promise<void> | void;
  onEdit: (record: Student) => void;
}

export function getStudentColumns({ onDelete, onEdit }: Options): ColumnsType<Student> {
  return [
    { title: "เลขประจำตัวนักเรียน", dataIndex: "studentCode", ...sortable },
    {
      title: "ชื่อ-นามสกุล",
      key: "name",
      ...sortable,
      render: (_, r) => `${r.prefix}${r.firstName} ${r.lastName}`,
    },
    { title: "เพศ", dataIndex: "gender", ...sortable },
    {
      title: "วันเกิด",
      dataIndex: "birthDate",
      ...sortable,
      render: (v: string) => (v ? new Date(v).toLocaleDateString("th-TH") : "-"),
    },
    { title: "ระดับชั้น", dataIndex: "gradeLevel", ...sortable },
    {
      title: "Action",
      key: "operation",
      fixed: "end",
      width: 160,
      render: (_, record) => (
        <TableActions
          deleteDescription={`ต้องการลบ ${record.firstName} ${record.lastName} ใช่หรือไม่?`}
          onDelete={() => onDelete(record)}
          onEdit={() => onEdit(record)}
        />
      ),
    },
  ];
}
