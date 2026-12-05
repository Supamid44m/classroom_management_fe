export interface Classroom {
  id: number;
  roomNumber: number;
  roomName: string;
  academicYear: string;
  gradeLevelId: number;
  homeroomTeacher: { id: number; name: string } | null;
}
