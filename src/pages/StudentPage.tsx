import { useMemo, useState } from "react";
import { Button, Flex, Typography } from "antd";
import dayjs from "dayjs";
import type { Student } from "../types/studenet";
import { getStudentColumns } from "../data/component/table/studentTable";
import { createStudent, deleteStudent, getStudents, updateStudent } from "../api/studentApi";
import type { StudentFilter } from "../api/studentApi";
import ServerTable from "../components/ServerTable";
import FormModal from "../components/FormModal";
import SearchForm from "../components/SearchForm";
import type { SearchValues } from "../components/SearchForm";
import StudentSearchFields from "../components/forms/StudentSearchFields";
import StudentFormFields from "../components/forms/StudentFormFields";
import type { StudentFormValues } from "../components/forms/StudentFormFields";

export default function StudentPage() {
  const [reloadToken, setReloadToken] = useState(0);
  const [filters, setFilters] = useState<SearchValues>({});
  // undefined = ปิด, "create" = เพิ่มใหม่, Student = แก้ไขแถวนั้น
  const [modal, setModal] = useState<"create" | Student>();
  const editing = modal && modal !== "create" ? modal : null;

  const columns = useMemo(
    () =>
      getStudentColumns({
        onDelete: async (record) => {
          await deleteStudent(record.id);
          setReloadToken((t) => t + 1);
        },
        onEdit: setModal,
      }),
    [],
  );

  async function handleSubmit(values: StudentFormValues) {
    const payload = { ...values, birthDate: values.birthDate.format("YYYY-MM-DD") };
    if (editing) await updateStudent(editing.id, payload);
    else await createStudent(payload);
    setReloadToken((t) => t + 1);
  }

  return (
    <>
      <Typography.Title level={3}>รายการนักเรียน</Typography.Title>
      <SearchForm onSearch={setFilters}>
        <StudentSearchFields />
      </SearchForm>
      <Flex justify="flex-end" style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setModal("create")}>
          เพิ่มนักเรียน
        </Button>
      </Flex>
      <ServerTable<Student>
        rowKey="id"
        columns={columns}
        reloadToken={reloadToken}
        filters={filters}
        fetcher={({ page, limit, sortBy, order, filters }) =>
          getStudents(page, limit, { sortBy, order, ...(filters as StudentFilter) })
        }
        unit="คน"
      />
      <FormModal<StudentFormValues>
        title={editing ? "แก้ไขนักเรียน" : "เพิ่มนักเรียน"}
        open={modal !== undefined}
        initialValues={
          editing
            ? {
                studentCode: editing.studentCode,
                genderId: editing.genderId,
                prefixId: editing.prefixId,
                firstName: editing.firstName,
                lastName: editing.lastName,
                birthDate: dayjs(editing.birthDate),
                gradeLevelId: editing.gradeLevelId,
              }
            : undefined
        }
        onSubmit={handleSubmit}
        onClose={() => setModal(undefined)}
      >
        <StudentFormFields />
      </FormModal>
    </>
  );
}
