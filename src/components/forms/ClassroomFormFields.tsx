import { useEffect, useState } from "react";
import { DatePicker, Form, Input, InputNumber, Select } from "antd";
import dayjs from "dayjs";
import { beYearToDayjs, buddhistDatePickerLocale } from "../../utils/buddhistLocale";
import { getGradeLevels, getTeachers, toGradeLevelOptions, toSelectOptions } from "../../api/masterDataApi";
import type { Option } from "../../types/option";

export interface ClassroomFormValues {
  roomNumber: number;
  roomName: string;
  academicYear: string;
  gradeLevelId: number;
  homeroomTeacherId: number;
}

const required = [{ required: true, message: "กรุณากรอกข้อมูล" }];

export default function ClassroomFormFields() {
  const [teachers, setTeachers] = useState<Option[]>([]);
  const [gradeLevels, setGradeLevels] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getTeachers(), getGradeLevels()])
      .then(([t, g]) => {
        if (cancelled) return;
        setTeachers(toSelectOptions(t));
        setGradeLevels(toGradeLevelOptions(g));
      })
      .catch((e) => console.error("Error fetching master data:", e))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Form.Item name="roomNumber" label="หมายเลขห้องเรียน" rules={required}>
        <InputNumber style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item name="roomName" label="ห้องเรียน" rules={required}>
        <Input />
      </Form.Item>
      <Form.Item
        name="academicYear"
        label="ปีการศึกษา"
        rules={required}
        getValueProps={(v?: string) => ({ value: beYearToDayjs(v) })}
        normalize={(v?: dayjs.Dayjs | null) => v?.format("BBBB")}
      >
        <DatePicker
          picker="year"
          locale={buddhistDatePickerLocale}
          style={{ width: "100%" }}
          disabledDate={(current) => current.isAfter(dayjs(), "day")}
        />
      </Form.Item>
      <Form.Item name="gradeLevelId" label="ระดับชั้น" rules={required}>
        <Select showSearch optionFilterProp="label" options={gradeLevels} loading={loading} />
      </Form.Item>
      <Form.Item name="homeroomTeacherId" label="ครูประจำชั้น" rules={required}>
        <Select showSearch optionFilterProp="label" options={teachers} loading={loading} />
      </Form.Item>
    </>
  );
}
