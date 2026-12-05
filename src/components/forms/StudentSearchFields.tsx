import { Form, Input, Select } from "antd";
import useStudentMasterData from "../../hooks/useStudentMasterData";

/** ชื่อ field ตรงกับ query ของ GET /student */
export default function StudentSearchFields() {
  const { gradeLevels, loading } = useStudentMasterData();

  return (
    <>
      <Form.Item name="studentCode" label="เลขประจำตัวนักเรียน">
        <Input allowClear style={{ width: 160 }} />
      </Form.Item>
      <Form.Item name="name" label="ชื่อหรือนามสกุล">
        <Input allowClear style={{ width: 180 }} />
      </Form.Item>
      <Form.Item name="gradeLevelId" label="ระดับชั้น">
        <Select allowClear options={gradeLevels} loading={loading} style={{ width: 160 }} />
      </Form.Item>
    </>
  );
}
