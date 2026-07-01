import React from "react";

export const StudentProfile = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6">
        Student Profile
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-semibold">
          Rahul Sharma
        </h2>

        <p className="mt-2">
          Roll No: CSE101
        </p>

        <p>
          Department: Computer Science
        </p>

        <p>
          Semester: 5
        </p>

      </div>

      <div className="bg-white rounded-xl shadow mt-6 p-6">

        <h2 className="text-xl font-semibold mb-4">
          Attendance Summary
        </h2>

        <div className="grid grid-cols-3 gap-4">

          <div className="bg-green-500 text-white p-4 rounded text-center">
            <h3>Present</h3>
            <p className="text-3xl font-bold">120</p>
          </div>

          <div className="bg-red-500 text-white p-4 rounded text-center">
            <h3>Absent</h3>
            <p className="text-3xl font-bold">15</p>
          </div>

          <div className="bg-yellow-400 p-4 rounded text-center">
            <h3>Late</h3>
            <p className="text-3xl font-bold">8</p>
          </div>

        </div>

      </div>

    </div>
  );
};