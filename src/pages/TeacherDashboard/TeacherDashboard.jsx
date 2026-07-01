import StudentCard from "../../components/common/StudentCard";
import SessionCard from "../../components/common/SessionCard";
import AttendanceTable from "../../components/common/AttendanceTable";
import MainLayout from "../../components/layout/MainLayout";

function TeacherDashboard() {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">
          Teacher Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <StudentCard
            name="Rahul Sharma"
            rollNo="CSE101"
            department="Computer Science"
          />

          <SessionCard
            title="Academic Session 2025-26"
            semester="Semester 5"
          />
        </div>

        <AttendanceTable />
      </div>
    </MainLayout>
  );
}

export default TeacherDashboard;