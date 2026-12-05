export interface Classroom {
  id: number;
  roomNumber: number;
  roomName: string;
  academicYear: string;
  gradeLevelId: number;
  homeroomTeacher: { id: number; name: string } | null;
}

export interface ClassroomStudents {
  classroomId: number;
  students: { id: number; name: string }[];
}
