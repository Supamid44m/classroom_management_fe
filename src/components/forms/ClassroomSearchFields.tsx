import { Form, Input, InputNumber, Select } from "antd";
import useTeacherOptions from "../../hooks/useTeacherOptions";

/** ชื่อ field ตรงกับ query ของ GET /classroom */
export default function ClassroomSearchFields() {
  const { options, loading } = useTeacherOptions();

  return (
    <>
      <Form.Item name="roomNumber" label="เลขที่ห้อง">
        <InputNumber style={{ width: 120 }} />
      </Form.Item>
      <Form.Item name="roomName" label="ชื่อห้อง">
        <Input allowClear style={{ width: 160 }} />
      </Form.Item>
      <Form.Item name="homeroomTeacher" label="ครูประจำชั้น">
        <Select
          allowClear
          showSearch
          optionFilterProp="label"
          options={options}
          loading={loading}
          style={{ width: 220 }}
        />
      </Form.Item>
    </>
  );
}
