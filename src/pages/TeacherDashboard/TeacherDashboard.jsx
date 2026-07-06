import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { FaBook, FaUserGraduate, FaCalendarAlt, FaChevronRight, FaRegClipboard } from "react-icons/fa";

function TeacherDashboard() {
  const { students, subjects, activeSession, activeSemester, getStudentSubjectStats } = useApp();
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.code || "");
  const navigate = useNavigate();

  const activeSubDetails = subjects.find(sub => sub.code === selectedSubject) || subjects[0];

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Teacher Console</h1>
          <p className="text-slate-500 mt-1 text-sm">Review classes, session schedules, and student academic compliance.</p>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card: Teacher Info */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
              RD
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Dr. Rahul Dev</h3>
              <p className="text-xs text-slate-400">Senior Professor, School of Computing</p>
            </div>
          </div>

          {/* Card: Academic Session */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-lg">
              <FaCalendarAlt />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">{activeSession}</h3>
              <p className="text-xs text-slate-400">{activeSemester}</p>
            </div>
          </div>

          {/* Card: Total Subjects */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-lg">
              <FaBook />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">{subjects.length} Active Courses</h3>
              <p className="text-xs text-slate-400">Assigned lectures</p>
            </div>
          </div>
        </div>

        {/* Core Workspace split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left panel: Subjects list selector */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">Assigned Subjects</h3>
            <div className="space-y-3">
              {subjects.map((sub) => (
                <button
                  key={sub.code}
                  onClick={() => setSelectedSubject(sub.code)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedSubject === sub.code
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10"
                      : "bg-white text-slate-700 border-slate-200/85 hover:border-slate-350 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className={`text-[10px] font-extrabold uppercase ${selectedSubject === sub.code ? "text-indigo-200" : "text-slate-400"}`}>
                        {sub.code}
                      </p>
                      <h4 className="text-xs font-bold mt-1 line-clamp-1">{sub.name}</h4>
                    </div>
                    <FaChevronRight className={`text-xs mt-1 ${selectedSubject === sub.code ? "text-white" : "text-slate-400"}`} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: Class Attendance Details & Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center flex-wrap gap-4 border-b border-slate-100 pb-5 mb-5">
                <div>
                  <h3 className="text-base font-extrabold text-slate-800">
                    Subject Tracker: {activeSubDetails?.code}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {activeSubDetails?.name} • Classes Conducted: {activeSubDetails?.classesHeld || 0}
                  </p>
                </div>
                
                <button
                  onClick={() => navigate("/attendance")}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 px-3 py-2 rounded-xl transition cursor-pointer"
                >
                  <FaRegClipboard />
                  Take Session Attendance
                </button>
              </div>

              {/* Students Register */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3 pr-4">Student</th>
                      <th className="pb-3 pr-4">Roll Number</th>
                      <th className="pb-3 pr-4">Department</th>
                      <th className="pb-3 text-right">Attendance Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {students.map((student) => {
                      const stats = getStudentSubjectStats(student.id, activeSubDetails?.code);
                      const isLow = stats.attendanceRate < 75;
                      return (
                        <tr key={student.id} className="hover:bg-slate-50/50 transition">
                          <td className="py-3.5 pr-4 font-bold text-slate-700">{student.name}</td>
                          <td className="py-3.5 pr-4 font-semibold text-slate-500">{student.rollNo}</td>
                          <td className="py-3.5 pr-4 text-slate-500">{student.department}</td>
                          <td className="py-3.5 text-right font-black">
                            <span className={`inline-block px-2.5 py-1 rounded-md ${
                              isLow ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            }`}>
                              {stats.attendanceRate}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}

export default TeacherDashboard;