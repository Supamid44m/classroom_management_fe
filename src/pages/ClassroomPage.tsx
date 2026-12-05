import { useMemo, useState } from "react";
import { Button, Flex, Typography } from "antd";
import type { Classroom } from "../types/classroom";
import { getClassroomColumns } from "../data/component/table/classroomTable";
import type { ClassroomFilter } from "../api/classroomApi";
import { createClassroom, deleteClassroom, getClassrooms, updateClassroom } from "../api/classroomApi";
import ServerTable from "../components/ServerTable";
import FormModal from "../components/FormModal";
import ClassroomStudentsModal from "../components/ClassroomStudentsModal";
import SearchForm from "../components/SearchForm";
import type { SearchValues } from "../components/SearchForm";
import ClassroomSearchFields from "../components/forms/ClassroomSearchFields";
import ClassroomFormFields from "../components/forms/ClassroomFormFields";
import type { ClassroomFormValues } from "../components/forms/ClassroomFormFields";

export default function ClassroomPage() {
  const [reloadToken, setReloadToken] = useState(0);
  const [filters, setFilters] = useState<SearchValues>({});
  // undefined = ปิด, "create" = เพิ่มใหม่, Classroom = แก้ไขแถวนั้น
  const [modal, setModal] = useState<"create" | Classroom>();
  const [viewing, setViewing] = useState<Classroom | null>(null);
  const editing = modal && modal !== "create" ? modal : null;

  const columns = useMemo(
    () =>
      getClassroomColumns({
        onDelete: async (record) => {
          await deleteClassroom(record.id);
          setReloadToken((t) => t + 1);
        },
        onEdit: setModal,
        onViewStudents: setViewing,
      }),
    [],
  );

  async function handleSubmit(values: ClassroomFormValues) {
    const { roomNumber, ...rest } = values;
    const payload = { roomNo: roomNumber, ...rest };
    if (editing) await updateClassroom(editing.id, payload);
    else await createClassroom(payload);
    setReloadToken((t) => t + 1);
  }

  return (
    <>
      <Typography.Title level={3}>รายการห้องเรียน</Typography.Title>
      <SearchForm onSearch={setFilters}>
        <ClassroomSearchFields />
      </SearchForm>
      <Flex justify="flex-end" style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setModal("create")}>
          เพิ่มห้องเรียน
        </Button>
      </Flex>
      <ServerTable<Classroom>
        rowKey="id"
        columns={columns}
        reloadToken={reloadToken}
        filters={filters}
        fetcher={({ page, limit, sortBy, order, filters }) =>
          getClassrooms(page, limit, { sortBy, order, ...(filters as ClassroomFilter) })
        }
        unit="ห้อง"
      />
      <FormModal<ClassroomFormValues>
        title={editing ? "แก้ไขห้องเรียน" : "เพิ่มห้องเรียน"}
        open={modal !== undefined}
        initialValues={
          editing
            ? {
                roomNumber: editing.roomNumber,
                roomName: editing.roomName,
                academicYear: editing.academicYear,
                gradeLevelId: editing.gradeLevelId,
                homeroomTeacherId: editing.homeroomTeacher?.id,
              }
            : undefined
        }
        onSubmit={handleSubmit}
        onClose={() => setModal(undefined)}
      >
        <ClassroomFormFields />
      </FormModal>
      <ClassroomStudentsModal classroom={viewing} onClose={() => setViewing(null)} />
    </>
  );
}
