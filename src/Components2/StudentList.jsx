import StudentCard from "./";

function StudentList({ students }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.roll}
          student={student}
        />
      ))}
    </div>
  );
}

export default StudentList;