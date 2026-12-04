import type { ColumnsType } from "antd/es/table";
import type { Student } from "../../../types/studenet";

const studentColumns: ColumnsType<Student> = [
  { title: "รหัสประจำตัว", dataIndex: "studentCode" },
  { title: "ชื่อ", dataIndex: "firstName" },
  { title: "นามสกุล", dataIndex: "lastName" },
  { title: "เพศ", dataIndex: "gender" },
  { title: "วันเกิด", dataIndex: "birthDate" },
  { title: "ระดับชั้น", dataIndex: "gradeLevel" },
];


export default studentColumns;