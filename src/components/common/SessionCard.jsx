function SessionCard({ title, semester }) {
  return (
    <div className="bg-white shadow rounded-xl p-5">
      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-gray-600">
        Semester: {semester}
      </p>
    </div>
  );
}

export default SessionCard;