import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaUserGraduate,
  FaArrowRight,
  FaBookOpen,
  FaChartLine,
  FaPlusCircle
} from "react-icons/fa";

function Dashboard() {
  const { students, subjects, attendanceLogs, getStudentStats } = useApp();
  const navigate = useNavigate();

  // Compute stats
  const totalStudents = students.length;

  // Let's get stats for the last log to show "Recent Class Stats"
  const recentLog = attendanceLogs.length > 0
    ? [...attendanceLogs].sort((a, b) => b.date.localeCompare(a.date))[0]
    : null;

  let presentToday = 0;
  let absentToday = 0;
  let lateToday = 0;
  let recentSubjectName = "N/A";
  let recentDateStr = "N/A";

  if (recentLog) {
    const records = recentLog.records || {};
    recentDateStr = new Date(recentLog.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    
    const matchedSubject = subjects.find(sub => sub.code === recentLog.subjectCode);
    recentSubjectName = matchedSubject ? matchedSubject.name : recentLog.subjectCode;

    Object.values(records).forEach(status => {
      if (status === "Present") presentToday++;
      else if (status === "Absent") absentToday++;
      else if (status === "Late") lateToday++;
    });
  } else {
    // Default fallback mock values if logs are cleared
    presentToday = 0;
    absentToday = 0;
    lateToday = 0;
  }

  // Calculate average attendance rate across all logs
  let totalOverallRate = 0;
  if (students.length > 0) {
    students.forEach(st => {
      totalOverallRate += getStudentStats(st.id).attendanceRate;
    });
  }
  const averageAttendance = students.length > 0
    ? Math.round(totalOverallRate / students.length)
    : 0;

  // SVG Chart Data Calculations
  // Let's calculate the attendance rate of the past 4 dates in logs
  const dateMap = {};
  attendanceLogs.forEach(log => {
    if (!dateMap[log.date]) {
      dateMap[log.date] = { present: 0, total: 0 };
    }
    Object.values(log.records || {}).forEach(status => {
      dateMap[log.date].total++;
      if (status === "Present" || status === "Late") {
        dateMap[log.date].present += status === "Present" ? 1 : 0.5;
      }
    });
  });

  const chartPoints = Object.keys(dateMap)
    .sort()
    .slice(-5)
    .map((date) => {
      const { present, total } = dateMap[date];
      const rate = total > 0 ? Math.round((present / total) * 100) : 100;
      return { date, rate };
    });

  // Fallback points for trend graph if empty
  const graphData = chartPoints.length > 0
    ? chartPoints
    : [
        { date: "Mon", rate: 85 },
        { date: "Tue", rate: 88 },
        { date: "Wed", rate: 92 },
        { date: "Thu", rate: 89 },
        { date: "Fri", rate: 91 }
      ];

  // Subject attendance rates
  const subjectRates = subjects.map(sub => {
    let present = 0;
    let total = 0;
    attendanceLogs.forEach(log => {
      if (log.subjectCode === sub.code) {
        Object.values(log.records || {}).forEach(status => {
          total++;
          if (status === "Present" || status === "Late") {
            present += status === "Present" ? 1 : 0.5;
          }
        });
      }
    });
    const rate = total > 0 ? Math.round((present / total) * 100) : 85; // default 85% fallback
    return { name: sub.name, code: sub.code, rate };
  });

  return (
    <MainLayout>
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1 text-sm">Real-time attendance stats, trends, and quick classroom controls.</p>
        </div>
        
        <button
          onClick={() => navigate("/attendance")}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition cursor-pointer text-sm"
        >
          <FaPlusCircle />
          <span>New Attendance Session</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric: Average Attendance */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg. Attendance</p>
              <h3 className="text-3xl font-black text-slate-800 mt-2">{averageAttendance}%</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
              <FaChartLine className="text-lg animate-pulse-slow" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-100">
              Compliance Limit: 75%
            </span>
          </div>
        </div>

        {/* Metric: Recent Present */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Present (Last Class)</p>
              <h3 className="text-3xl font-black text-slate-800 mt-2">{presentToday}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <FaCheckCircle className="text-lg" />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400 font-medium truncate">
            {recentSubjectName} ({recentDateStr})
          </div>
        </div>

        {/* Metric: Recent Absent / Late */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-amber-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Late / Absent</p>
              <h3 className="text-3xl font-black text-slate-800 mt-2">{lateToday} / {absentToday}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <FaClock className="text-lg" />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400 font-medium truncate">
            Needs review for make-up alerts
          </div>
        </div>

        {/* Metric: Total Students */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Students</p>
              <h3 className="text-3xl font-black text-slate-800 mt-2">{totalStudents}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
              <FaUserGraduate className="text-lg" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase bg-purple-50 text-purple-700 px-2 py-0.5 rounded border border-purple-100 cursor-pointer" onClick={() => navigate("/students")}>
              View Directory
            </span>
          </div>
        </div>

      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend chart (SVG) */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm lg:col-span-2">
          <h3 className="text-base font-bold text-slate-800 mb-6">Attendance Rate Trend</h3>
          
          <div className="relative h-64 w-full flex items-end justify-between">
            {/* Draw custom SVG Line chart */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" />
              
              {/* Path and Gradient */}
              {graphData.length > 1 && (() => {
                const step = 500 / (graphData.length - 1);
                // Convert rates (0-100) to svg height (200 down to 20)
                const points = graphData.map((d, i) => {
                  const x = i * step;
                  const y = 180 - (d.rate / 100) * 150;
                  return { x, y };
                });

                const dString = points.reduce((acc, p, i) => {
                  return acc + `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y} `;
                }, "");

                const areaString = dString + `L ${points[points.length - 1].x} 200 L 0 200 Z`;

                return (
                  <>
                    <path d={areaString} fill="url(#grad)" />
                    <path d={dString} fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" />
                    {points.map((p, i) => (
                      <circle key={i} cx={p.x} cy={p.y} r="5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                    ))}
                  </>
                );
              })()}
            </svg>
            
            {/* Label overlays */}
            <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 pt-2 border-t border-slate-100 mt-2">
              {graphData.map((d, i) => (
                <div key={i} className="text-center">
                  <span className="block text-[10px] font-bold text-slate-400">
                    {d.date.length > 5 ? new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : d.date}
                  </span>
                  <span className="block text-xs font-black text-indigo-600 mt-0.5">{d.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick controls / Activity */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800 mb-4">Quick Shortcuts</h3>
            
            <div className="space-y-3">
              <button
                onClick={() => navigate("/attendance")}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/40 hover:border-indigo-200/50 rounded-xl transition text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <FaCheckSquare className="text-xs" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Attendance Register</h4>
                    <p className="text-[10px] text-slate-400">Record check-ins for active class</p>
                  </div>
                </div>
                <FaArrowRight className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all text-xs" />
              </button>

              <button
                onClick={() => navigate("/students")}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200/40 hover:border-emerald-200/50 rounded-xl transition text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <FaUserGraduate className="text-xs" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Add New Student</h4>
                    <p className="text-[10px] text-slate-400">Register name & email tags</p>
                  </div>
                </div>
                <FaArrowRight className="text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all text-xs" />
              </button>

              <button
                onClick={() => navigate("/attendance-reports")}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50 hover:bg-purple-50/50 border border-slate-200/40 hover:border-purple-200/50 rounded-xl transition text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                    <FaBookOpen className="text-xs" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Weekly Reports</h4>
                    <p className="text-[10px] text-slate-400">Download CSV & view analytics</p>
                  </div>
                </div>
                <FaArrowRight className="text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all text-xs" />
              </button>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 mt-4">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Academic Status</h4>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Warning threshold:</span>
              <span className="font-extrabold text-rose-500 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded">75% Min</span>
            </div>
          </div>
        </div>

      </div>

      {/* Subject Wise Cards */}
      <div>
        <h3 className="text-lg font-extrabold text-slate-800 mb-6">Subject Compliance Rates</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjectRates.map((sub, idx) => (
            <div key={idx} className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:-translate-y-1 transition duration-300">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200/50">
                    {sub.code}
                  </span>
                  <h4 className="text-sm font-bold text-slate-800 mt-2 line-clamp-1">{sub.name}</h4>
                </div>
                <span className={`text-sm font-black px-2 py-1 rounded ${
                  sub.rate >= 75 ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"
                }`}>
                  {sub.rate}%
                </span>
              </div>
              
              <div className="mt-5">
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      sub.rate >= 75 ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{ width: `${sub.rate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;