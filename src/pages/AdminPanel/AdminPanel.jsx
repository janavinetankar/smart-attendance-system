import React from "react";

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Teachers</h2>
          <p className="text-4xl mt-3">25</p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Students</h2>
          <p className="text-4xl mt-3">500</p>
        </div>

        <div className="bg-purple-600 text-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Subjects</h2>
          <p className="text-4xl mt-3">18</p>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow mt-8 p-6">
        <h2 className="text-xl font-semibold mb-4">Admin Actions</h2>

        <div className="flex gap-4 flex-wrap">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Teacher
          </button>

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Add Student
          </button>

          <button className="bg-purple-600 text-white px-4 py-2 rounded">
            Manage Sessions
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;