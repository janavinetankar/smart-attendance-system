import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaSearch, FaUserPlus, FaTimes, FaGraduationCap, FaEnvelope, FaBuilding } from "react-icons/fa";

function Students() {
  const { students, addStudent, getStudentStats, warningThreshold } = useApp();
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  
  // Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    rollNo: "",
    department: "Computer Science",
    semester: "Semester 5",
    email: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStudent(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.rollNo || !newStudent.email) {
      alert("Please fill in all fields.");
      return;
    }
    
    addStudent(newStudent);
    
    // Reset state & close
    setNewStudent({
      name: "",
      rollNo: "",
      department: "Computer Science",
      semester: "Semester 5",
      email: ""
    });
    setShowAddModal(false);
  };

  // Filter students list
  const filteredStudents = students.filter(st => {
    const matchesSearch = st.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          st.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = deptFilter === "All" || st.department === deptFilter;
    
    return matchesSearch && matchesDept;
  });

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Students Directory</h1>
          <p className="text-slate-500 mt-1 text-sm">Monitor academic registrations and real-time attendance compliance.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition cursor-pointer text-sm"
        >
          <FaUserPlus />
          <span>Add New Student</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
            <FaSearch className="text-sm" />
          </span>
          <input
            type="text"
            placeholder="Search students by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Dept Filter */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {["All", "Computer Science", "Information Technology"].map((dept) => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                deptFilter === dept
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-500 border-slate-200 hover:text-slate-900"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Students Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((st) => {
          const stats = getStudentStats(st.id);
          const isLow = stats.attendanceRate < warningThreshold;

          return (
            <div key={st.id} className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition duration-300 relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-800 leading-tight">{st.name}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                      {st.rollNo} • {st.semester}
                    </p>
                  </div>
                  <span className={`text-xs font-black px-2.5 py-1 rounded-md border ${
                    isLow 
                      ? "bg-rose-50 text-rose-600 border-rose-100" 
                      : "bg-emerald-50 text-emerald-600 border-emerald-100"
                  }`}>
                    {stats.attendanceRate}%
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-slate-400 text-xs" />
                    <span className="truncate">{st.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaBuilding className="text-slate-400 text-xs" />
                    <span>{st.department}</span>
                  </div>
                </div>
              </div>

              {/* Progress and compliance alerts */}
              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2">
                  <span>Present: {stats.present}d</span>
                  <span>Absent: {stats.absent}d</span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mb-3">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isLow ? "bg-rose-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${stats.attendanceRate}%` }}
                  ></div>
                </div>

                {isLow && (
                  <div className="text-[10px] text-rose-500 font-bold bg-rose-50 border border-rose-100 rounded px-2.5 py-1 text-center">
                    Warning: Attendance below threshold!
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-12 bg-white border border-slate-200/80 rounded-3xl">
          <p className="text-slate-400 text-sm font-medium">No students match your query.</p>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 max-w-md w-full relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-800 transition"
            >
              <FaTimes />
            </button>

            <h2 className="text-xl font-extrabold text-slate-800 mb-5 flex items-center gap-2">
              <FaGraduationCap className="text-indigo-600" />
              Register New Student
            </h2>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={newStudent.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Roll Number
                </label>
                <input
                  type="text"
                  name="rollNo"
                  value={newStudent.rollNo}
                  onChange={handleInputChange}
                  placeholder="e.g. CSE115"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={newStudent.email}
                  onChange={handleInputChange}
                  placeholder="name@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Department
                </label>
                <select
                  name="department"
                  value={newStudent.department}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                </select>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl py-3 text-xs transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-xs shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  Save Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

export default Students;