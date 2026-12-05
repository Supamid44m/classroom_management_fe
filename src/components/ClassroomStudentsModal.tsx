import { useEffect, useState } from "react";
import { Alert, Button, List, Modal, Popconfirm, Select, Space, message } from "antd";
import { isAxiosError } from "axios";
import {
  addStudentToClassroom,
  getAvailableStudents,
  getClassroomStudents,
  removeStudentFromClassroom,
} from "../api/classroomApi";
import { toSelectOptions } from "../api/masterDataApi";
import type { Classroom, ClassroomStudents } from "../types/classroom";

interface Props {
  classroom: Classroom | null;
  onClose: () => void;
}

interface Result {
  classroomId: number;
  students: ClassroomStudents["students"];
  available: { value: number; label: string }[];
  error: string | null;
}

export default function ClassroomStudentsModal({ classroom, onClose }: Props) {
  const [result, setResult] = useState<Result | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const id = classroom?.id;

  useEffect(() => {
    if (id === undefined) return;
    let cancelled = false;
    async function load(classroomId: number) {
      try {
        const [res, available] = await Promise.all([
          getClassroomStudents(classroomId),
          getAvailableStudents(classroomId),
        ]);
        if (!cancelled) {
          setResult({ classroomId, students: res.students, available: toSelectOptions(available), error: null });
        }
      } catch (e) {
        console.error("Error fetching classroom students:", e);
        if (!cancelled) {
          const message = e instanceof Error ? e.message : "Unknown error";
          setResult({ classroomId, students: [], available: [], error: message });
        }
      }
    }

    load(id);
    return () => {
      cancelled = true;
    };
  }, [id, reloadToken]);

  // ผลลัพธ์ของห้องก่อนหน้า (หรือกำลังโหลดใหม่หลังเพิ่ม) ถือว่ายังโหลดอยู่
  const current = result?.classroomId === id ? result : null;

  async function handleAdd() {
    if (id === undefined || selected === null) return;
    setAdding(true);
    try {
      await addStudentToClassroom(id, selected);
      message.success("เพิ่มนักเรียนสำเร็จ");
      setSelected(null);
      setReloadToken((t) => t + 1);
    } catch (e) {
      console.error("Add student failed:", e);
      const detail = isAxiosError(e) ? e.response?.data?.message : undefined;
      message.error(`เพิ่มนักเรียนไม่สำเร็จ${detail ? `: ${[detail].flat().join(", ")}` : ""}`);
    } finally {
      setAdding(false);
    }
  }

  async function handleRemove(studentId: number) {
    if (id === undefined) return;
    try {
      await removeStudentFromClassroom(id, studentId);
      message.success("นำนักเรียนออกจากห้องสำเร็จ");
      setReloadToken((t) => t + 1);
    } catch (e) {
      console.error("Remove student failed:", e);
      const detail = isAxiosError(e) ? e.response?.data?.message : undefined;
      message.error(`นำนักเรียนออกไม่สำเร็จ${detail ? `: ${[detail].flat().join(", ")}` : ""}`);
    }
  }

  return (
    <Modal
      centered
      destroyOnHidden
      title={classroom ? `นักเรียนห้อง ${classroom.roomName}` : ""}
      open={classroom !== null}
      footer={null}
      onCancel={onClose}
    >
      {current?.error && (
        <Alert type="error" showIcon message={`โหลดข้อมูลไม่สำเร็จ: ${current.error}`} />
      )}
      {current && !current.error && (
        <Space.Compact style={{ width: "100%", marginBottom: 16 }}>
          <Select
            showSearch
            allowClear
            optionFilterProp="label"
            placeholder="เลือกนักเรียนที่ยังไม่มีห้อง (ระดับชั้นเดียวกัน)"
            notFoundContent="ไม่มีนักเรียนที่เพิ่มได้"
            style={{ flex: 1 }}
            options={current.available}
            value={selected}
            onChange={(v) => setSelected(v ?? null)}
          />
          <Button type="primary" disabled={selected === null} loading={adding} onClick={handleAdd}>
            เพิ่ม
          </Button>
        </Space.Compact>
      )}
      {!current?.error && (
        <List
          loading={!current}
          dataSource={current?.students ?? []}
          locale={{ emptyText: "ยังไม่มีนักเรียนในห้องนี้" }}
          header={current ? `ทั้งหมด ${current.students.length} คน` : undefined}
          renderItem={(s, i) => (
            <List.Item
              actions={[
                <Popconfirm
                  key="remove"
                  title="นำนักเรียนออกจากห้อง"
                  description={`ต้องการนำ ${s.name} ออกจากห้องนี้ใช่หรือไม่?`}
                  okText="นำออก"
                  cancelText="ยกเลิก"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => handleRemove(s.id)}
                >
                  <Button size="small" danger>
                    นำออก
                  </Button>
                </Popconfirm>,
              ]}
            >
              {i + 1}. {s.name}
            </List.Item>
          )}
          style={{ maxHeight: 400, overflowY: "auto" }}
        />
      )}
    </Modal>
  );
}
