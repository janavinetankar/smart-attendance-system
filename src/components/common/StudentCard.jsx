function StudentCard({ name, rollNo, department }) {
  return (
    <div className="bg-white shadow rounded-xl p-5">
      <h2 className="text-xl font-bold">{name}</h2>

      <p className="text-gray-600">
        Roll No: {rollNo}
      </p>

      <p className="text-gray-600">
        Department: {department}
      </p>
    </div>
  );
}

export default StudentCard;