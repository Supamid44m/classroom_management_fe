import type { ColumnsType } from "antd/es/table";
import type { Classroom } from "../../../types/classroom";

const classroomColumns: ColumnsType<Classroom> = [
  { title: "หมายเลขห้องเรียน", dataIndex: "roomNumber" },
  { title: "ห้องเรียน", dataIndex: "roomName" },
  { title: "ปีการศึกษา", dataIndex: "academicYear" },
  { title: "ครูประจำชั้น", dataIndex: "homeroomTeacher" },
];


export default classroomColumns;