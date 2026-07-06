import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import {
  FaCheck,
  FaTimes,
  FaClock,
  FaCalendarAlt,
  FaBook,
  FaCheckCircle,
  FaRegCheckCircle
} from "react-icons/fa";

function Attendance() {
  const { students, subjects, saveAttendance } = useApp();
  const navigate = useNavigate();

  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.code || "");
  const [date, setDate] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });

  // Track attendance records: { [studentId]: "Present" | "Absent" | "Late" }
  // Default all to "Present" to make it quick and easy
  const [records, setRecords] = useState(() => {
    const initial = {};
    students.forEach(st => {
      initial[st.id] = "Present";
    });
    return initial;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleStatusChange = (studentId, status) => {
    setRecords(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const markAll = (status) => {
    const updated = {};
    students.forEach(st => {
      updated[st.id] = status;
    });
    setRecords(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      saveAttendance(date, selectedSubject, records);
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1200); // realistic mock saving transition
  };

  // Count active stats
  const countStats = () => {
    let present = 0;
    let absent = 0;
    let late = 0;
    Object.values(records).forEach(status => {
      if (status === "Present") present++;
      else if (status === "Absent") absent++;
      else if (status === "Late") late++;
    });
    return { present, absent, late, total: students.length };
  };

  const stats = countStats();

  return (
    <MainLayout>
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Attendance Register</h1>
        <p className="text-slate-500 mt-1 text-sm">Select subject and date to mark student attendance details.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Selection bar */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 w-full space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <FaBook className="text-indigo-500" />
              Select Course
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              required
            >
              {subjects.map((sub) => (
                <option key={sub.code} value={sub.code}>
                  {sub.code} - {sub.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 w-full space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <FaCalendarAlt className="text-indigo-500" />
              Academic Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              required
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={() => markAll("Present")}
              className="flex-1 md:flex-none text-xs font-bold border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/60 px-4.5 py-3 rounded-xl transition cursor-pointer"
            >
              Mark All Present
            </button>
            <button
              type="button"
              onClick={() => markAll("Absent")}
              className="flex-1 md:flex-none text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100/60 px-4.5 py-3 rounded-xl transition cursor-pointer"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Aggregate statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-100 border border-slate-200/50 p-4 rounded-2xl text-center">
            <p className="text-[10px] font-extrabold uppercase text-slate-400">Total Students</p>
            <p className="text-2xl font-black text-slate-700 mt-1">{stats.total}</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-center">
            <p className="text-[10px] font-extrabold uppercase text-emerald-600">Present</p>
            <p className="text-2xl font-black text-emerald-700 mt-1">{stats.present}</p>
          </div>
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl text-center">
            <p className="text-[10px] font-extrabold uppercase text-amber-600">Late</p>
            <p className="text-2xl font-black text-amber-700 mt-1">{stats.late}</p>
          </div>
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-center">
            <p className="text-[10px] font-extrabold uppercase text-rose-600">Absent</p>
            <p className="text-2xl font-black text-rose-700 mt-1">{stats.absent}</p>
          </div>
        </div>

        {/* Student Register Table */}
        <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Roll No</th>
                  <th className="py-4 px-6">Student Name</th>
                  <th className="py-4 px-6">Department</th>
                  <th className="py-4 px-6 text-center">Attendance Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {students.map((student) => {
                  const activeStatus = records[student.id] || "Present";
                  return (
                    <tr key={student.id} className="hover:bg-slate-50/30 transition">
                      <td className="py-4 px-6 font-bold text-slate-400">{student.rollNo}</td>
                      <td className="py-4 px-6 font-semibold text-slate-800">{student.name}</td>
                      <td className="py-4 px-6 text-slate-500 text-xs">{student.department}</td>
                      <td className="py-4 px-6">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStatusChange(student.id, "Present")}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              activeStatus === "Present"
                                ? "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/10"
                                : "bg-white text-slate-400 border-slate-200 hover:text-emerald-500 hover:bg-slate-50"
                            }`}
                          >
                            <FaCheck className="text-[10px]" />
                            <span>Present</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStatusChange(student.id, "Late")}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              activeStatus === "Late"
                                ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/10"
                                : "bg-white text-slate-400 border-slate-200 hover:text-amber-500 hover:bg-slate-50"
                            }`}
                          >
                            <FaClock className="text-[10px]" />
                            <span>Late</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStatusChange(student.id, "Absent")}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              activeStatus === "Absent"
                                ? "bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/10"
                                : "bg-white text-slate-400 border-slate-200 hover:text-rose-500 hover:bg-slate-50"
                            }`}
                          >
                            <FaTimes className="text-[10px]" />
                            <span>Absent</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Save & Submit Register"
            )}
          </button>
        </div>
      </form>

      {/* Success Animation Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 max-w-md w-full text-center relative animate-float">
            <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center text-3xl mb-4 border border-emerald-100">
              <FaCheckCircle className="animate-bounce" />
            </div>
            
            <h2 className="text-xl font-extrabold text-slate-800">Attendance Saved!</h2>
            <p className="text-slate-500 text-sm mt-2">
              The attendance logs for subject code <span className="font-bold text-slate-700">{selectedSubject}</span> have been registered.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => { setShowSuccessModal(false); navigate("/"); }}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 text-xs font-semibold shadow shadow-indigo-600/10 cursor-pointer"
              >
                Go to Dashboard
              </button>
              <button
                type="button"
                onClick={() => { setShowSuccessModal(false); navigate("/attendance-reports"); }}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-750 rounded-xl py-3 text-xs font-semibold cursor-pointer"
              >
                View Analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

export default Attendance;