import { Form, DatePicker, Input, Select } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { buddhistDatePickerLocale } from "../../utils/buddhistLocale";
import useStudentMasterData from "../../hooks/useStudentMasterData";

export interface StudentFormValues {
  studentCode: string;
  genderId: number;
  prefixId: number;
  firstName: string;
  lastName: string;
  birthDate: Dayjs;
  gradeLevelId: number;
}

const required = [{ required: true, message: "กรุณากรอกข้อมูล" }];

export default function StudentFormFields() {
  const { genders, prefixes, gradeLevels, loading } = useStudentMasterData();
  const form = Form.useFormInstance<StudentFormValues>();
  const genderId = Form.useWatch("genderId", form);

  const prefixOptions = genderId
    ? prefixes.filter((p) => p.genderId === genderId)
    : prefixes;

  return (
    <>
      <Form.Item
        name="studentCode"
        label="เลขประจำตัวนักเรียน"
        rules={required}
      >
        <Input />
      </Form.Item>
      <Form.Item name="genderId" label="เพศ" rules={required}>
        <Select
          options={genders}
          loading={loading}
          onChange={() => form.setFieldValue("prefixId", undefined)}
        />
      </Form.Item>
      <Form.Item name="prefixId" label="คำนำหน้า" rules={required}>
        <Select options={prefixOptions} loading={loading} />
      </Form.Item>
      <Form.Item name="firstName" label="ชื่อ" rules={required}>
        <Input />
      </Form.Item>
      <Form.Item name="lastName" label="นามสกุล" rules={required}>
        <Input />
      </Form.Item>
      <Form.Item
        name="birthDate"
        label="วันเกิด"
        rules={required}
      >
        <DatePicker
          style={{ width: "100%" }}
          locale={buddhistDatePickerLocale}
          format="DD/MM/BBBB"
          disabledDate={(current) => current.isAfter(dayjs(), "day")}
        />
      </Form.Item>
      <Form.Item name="gradeLevelId" label="ระดับชั้น" rules={required}>
        <Select options={gradeLevels} loading={loading} />
      </Form.Item>
    </>
  );
}
