import StatusBadge from "./StatusBadge";

function AttendanceTable() {
  const students = [
    { id: 1, name: "Rahul", status: "Present" },
    { id: 2, name: "Priya", status: "Absent" },
    { id: 3, name: "Amit", status: "Late" },
  ];

  return (
    <table className="w-full border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 border">Name</th>
          <th className="p-3 border">Status</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td className="p-3 border">{student.name}</td>

            <td className="p-3 border">
              <StatusBadge status={student.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AttendanceTable;