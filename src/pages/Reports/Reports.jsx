import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaExclamationTriangle, FaCheckCircle, FaUserClock, FaChartBar, FaFileCsv } from "react-icons/fa";

function Reports() {
  const { students, subjects, getStudentStats, warningThreshold } = useApp();

  // Find students under threshold
  const criticalStudents = students.map(st => {
    const stats = getStudentStats(st.id);
    return { ...st, stats };
  }).filter(st => st.stats.attendanceRate < warningThreshold);

  // Compute aggregate stats
  let totalPresent = 0;
  let totalAbsent = 0;
  let totalLate = 0;
  let totalRecords = 0;

  students.forEach(st => {
    const stats = getStudentStats(st.id);
    totalPresent += stats.present;
    totalAbsent += stats.absent;
    totalLate += stats.late;
    totalRecords += stats.total;
  });

  const overallPresentRate = totalRecords > 0 
    ? Math.round(((totalPresent + totalLate * 0.5) / totalRecords) * 100)
    : 100;

  return (
    <MainLayout>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Academic Analytics</h1>
        <p className="text-slate-500 mt-1 text-sm">Overview of student attendance compliance, critical alerts, and course compliance.</p>
      </div>

      {/* Grid: Stats and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Alerts & Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card: Critical Warnings */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-800 mb-4 flex items-center gap-2">
              <FaExclamationTriangle className="text-rose-500 text-sm animate-pulse-slow" />
              Critical Attendance Alerts ({warningThreshold}% Threshold)
            </h3>
            
            {criticalStudents.length > 0 ? (
              <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                {criticalStudents.map(st => (
                  <div key={st.id} className="py-3.5 flex justify-between items-center gap-4">
                    <div>
                      <p className="text-sm font-bold text-slate-700">{st.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                        {st.rollNo} • {st.department}
                      </p>
                    </div>
                    <span className="text-xs font-black text-rose-600 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-md">
                      {st.stats.attendanceRate}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FaCheckCircle className="text-emerald-500 text-3xl mx-auto mb-2" />
                <p className="text-slate-400 text-xs font-semibold">All students are above the 75% attendance threshold!</p>
              </div>
            )}
          </div>

          {/* Subject Stats */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Course Comparison Analytics</h3>
            <div className="space-y-4">
              {subjects.map(sub => {
                // Mock averages for representation
                const rates = [88, 72, 94, 81, 79];
                const mockRate = rates[sub.name.length % rates.length];
                const isWarning = mockRate < warningThreshold;

                return (
                  <div key={sub.code} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-700">{sub.code} - {sub.name}</span>
                      <span className={`font-extrabold ${isWarning ? "text-rose-600" : "text-emerald-600"}`}>
                        {mockRate}% avg
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${isWarning ? "bg-rose-500" : "bg-emerald-500"}`}
                        style={{ width: `${mockRate}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Global Rate Ring */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm text-center">
            <h3 className="text-base font-extrabold text-slate-800 mb-6">Global Compliance Rate</h3>
            
            {/* Circular Progress Ring */}
            <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  stroke="#4f46e5" 
                  strokeWidth="8" 
                  fill="transparent" 
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * overallPresentRate) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black text-slate-800">{overallPresentRate}%</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Average</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 text-center text-xs border-t border-slate-100 pt-6">
              <div>
                <p className="text-[10px] font-bold text-slate-400">Present</p>
                <p className="text-base font-black text-emerald-600 mt-0.5">{totalPresent}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400">Late</p>
                <p className="text-base font-black text-amber-500 mt-0.5">{totalLate}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400">Absent</p>
                <p className="text-base font-black text-rose-600 mt-0.5">{totalAbsent}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </MainLayout>
  );
}

export default Reports;