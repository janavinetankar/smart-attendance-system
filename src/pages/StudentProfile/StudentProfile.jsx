import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { FaGraduationCap, FaCalendarAlt, FaCalculator, FaChevronRight, FaTimesCircle, FaCheckCircle, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const StudentProfile = () => {
  const { students, subjects, getStudentStats, getStudentSubjectStats, warningThreshold, logout } = useApp();
  const navigate = useNavigate();

  // For presentation, student has ID = 1 (Rahul Sharma)
  const studentId = 1;
  const student = students.find(s => s.id === studentId) || students[0];

  const overallStats = getStudentStats(student.id);

  // Calculator states
  const [totalLeft, setTotalLeft] = useState(15);
  const [attendLeft, setAttendLeft] = useState(12);

  // Bunk Calculator Logic
  // Overall rate = (present + late * 0.5) / total
  const projectedPresent = overallStats.present + (overallStats.late * 0.5) + parseFloat(attendLeft || 0);
  const projectedTotal = overallStats.total + parseFloat(totalLeft || 0);
  const projectedRate = projectedTotal > 0 
    ? Math.round((projectedPresent / projectedTotal) * 100)
    : 100;

  const isProjectedEligible = projectedRate >= warningThreshold;

  const handleLogoutClick = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      
      {/* Student Top Header / Dashboard Navbar */}
      <header className="bg-slate-900 text-white px-6 py-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white font-extrabold text-xl flex items-center justify-center shadow">
              {student ? student.name.charAt(0) : "S"}
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">{student?.name || "Rahul Sharma"}</h1>
              <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider mt-0.5">
                Roll No: {student?.rollNo} • {student?.department}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogoutClick}
            className="bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl border border-slate-800 transition cursor-pointer"
          >
            Log Out Portal
          </button>
        </div>
      </header>

      {/* Main Student Portal Content */}
      <main className="max-w-7xl mx-auto px-6 mt-8 space-y-8">
        
        {/* Core Stats Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Circular overall progress */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm text-center">
            <h3 className="text-base font-extrabold text-slate-800 mb-6">Overall Attendance Status</h3>
            
            <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  stroke={overallStats.attendanceRate >= warningThreshold ? "#10b981" : "#f43f5e"}
                  strokeWidth="8" 
                  fill="transparent" 
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * overallStats.attendanceRate) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black text-slate-800">{overallStats.attendanceRate}%</span>
                <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md mt-1.5 border ${
                  overallStats.attendanceRate >= warningThreshold 
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                    : "bg-rose-50 text-rose-600 border-rose-100"
                }`}>
                  {overallStats.attendanceRate >= warningThreshold ? "Eligible" : "Defaulter"}
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 text-center text-xs border-t border-slate-100 pt-6">
              <div>
                <p className="text-[10px] font-bold text-slate-400">Classes Present</p>
                <p className="text-base font-black text-slate-800 mt-0.5">{overallStats.present}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400">Classes Late</p>
                <p className="text-base font-black text-slate-800 mt-0.5">{overallStats.late}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400">Classes Absent</p>
                <p className="text-base font-black text-slate-800 mt-0.5">{overallStats.absent}</p>
              </div>
            </div>
          </div>

          {/* Bunk / Attendance Goal Calculator */}
          <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <FaCalculator className="text-indigo-500 text-sm" />
                Attendance Goal Calculator
              </h3>
              <p className="text-slate-400 text-xs">
                Estimate how upcoming lectures will affect your compliance threshold eligibility. Specify the remaining lectures and how many you intend to attend.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Remaining Classes in Term</label>
                  <input
                    type="number"
                    min="0"
                    value={totalLeft}
                    onChange={(e) => setTotalLeft(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Planned Classes to Attend</label>
                  <input
                    type="number"
                    min="0"
                    max={totalLeft}
                    value={attendLeft}
                    onChange={(e) => setAttendLeft(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>
            </div>

            {/* Calculations results banner */}
            <div className={`mt-6 p-5 rounded-2xl border flex flex-col sm:flex-row justify-between items-center gap-4 ${
              isProjectedEligible 
                ? "bg-emerald-50/50 border-emerald-100 text-emerald-800" 
                : "bg-rose-50/50 border-rose-100 text-rose-800"
            }`}>
              <div className="text-center sm:text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider">Projected Attendance Rate</p>
                <p className="text-2xl font-black mt-1">{projectedRate}%</p>
              </div>
              <div className="flex items-center gap-2 bg-white px-4.5 py-2.5 rounded-xl border font-bold text-xs shadow-sm">
                {isProjectedEligible ? (
                  <>
                    <FaCheckCircle className="text-emerald-500" />
                    <span className="text-emerald-700">Eligible (Threshold met)</span>
                  </>
                ) : (
                  <>
                    <FaTimesCircle className="text-rose-500" />
                    <span className="text-rose-700">Warning (Below threshold)</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Subject-Wise breakdown */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-800 mb-6">Subject Compliance Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map(sub => {
              const stats = getStudentSubjectStats(student.id, sub.code);
              const isLow = stats.attendanceRate < warningThreshold;

              return (
                <div key={sub.code} className="bg-slate-50/50 border border-slate-200/50 rounded-2xl p-5 hover:bg-slate-50 transition">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {sub.code}
                      </span>
                      <h4 className="text-sm font-bold text-slate-850 mt-2 line-clamp-1">{sub.name}</h4>
                    </div>
                    <span className={`text-xs font-black px-2 py-1 rounded border ${
                      isLow ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                    }`}>
                      {stats.attendanceRate}%
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mb-3">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isLow ? "bg-rose-500" : "bg-emerald-500"
                        }`}
                        style={{ width: `${stats.attendanceRate}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between text-[9px] font-bold text-slate-400">
                      <span>Present: {stats.present}d</span>
                      <span>Absent: {stats.absent}d</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </main>
    </div>
  );
};
export default StudentProfile;