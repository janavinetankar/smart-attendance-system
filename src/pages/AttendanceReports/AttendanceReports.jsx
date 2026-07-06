import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaFileCsv, FaSearch, FaFilter, FaCalendarAlt, FaChevronDown } from "react-icons/fa";

function AttendanceReports() {
  const { attendanceLogs, students, subjects } = useApp();

  // Filter States
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Flatten logs for easy rendering: { date, subject, studentName, rollNo, status }
  const flatLogs = [];
  attendanceLogs.forEach(log => {
    const subObj = subjects.find(s => s.code === log.subjectCode);
    const subjectName = subObj ? `${log.subjectCode} - ${subObj.name}` : log.subjectCode;

    Object.keys(log.records || {}).forEach(studentId => {
      const student = students.find(s => s.id === parseInt(studentId, 10));
      if (student) {
        flatLogs.push({
          date: log.date,
          subjectCode: log.subjectCode,
          subject: subjectName,
          studentName: student.name,
          rollNo: student.rollNo,
          status: log.records[studentId],
          studentId: student.id
        });
      }
    });
  });

  // Apply filters
  const filteredLogs = flatLogs.filter(log => {
    const matchesSubject = selectedSubject === "All" || log.subjectCode === selectedSubject;
    const matchesDate = !selectedDate || log.date === selectedDate;
    const matchesStatus = selectedStatus === "All" || log.status === selectedStatus;
    const matchesSearch = !searchQuery || 
      log.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.rollNo.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSubject && matchesDate && matchesStatus && matchesSearch;
  }).sort((a, b) => b.date.localeCompare(a.date)); // Sort latest first

  // Export to CSV helper
  const handleExportCSV = () => {
    if (filteredLogs.length === 0) {
      alert("No data available to export.");
      return;
    }

    let csvContent = "Date,Subject Code,Subject Name,Student Name,Roll Number,Status\n";
    
    filteredLogs.forEach(item => {
      // Find subject name without code prefix for CSV clarity
      const subName = item.subject.replace(`${item.subjectCode} - `, "");
      // Clean names in case of commas
      const cleanStudentName = `"${item.studentName.replace(/"/g, '""')}"`;
      const cleanSubjectName = `"${subName.replace(/"/g, '""')}"`;
      
      csvContent += `${item.date},${item.subjectCode},${cleanSubjectName},${cleanStudentName},${item.rollNo},${item.status}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `aura_attendance_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Attendance Logs</h1>
          <p className="text-slate-500 mt-1 text-sm">Query, filter, and export detailed class attendance logs.</p>
        </div>

        <button
          onClick={handleExportCSV}
          disabled={filteredLogs.length === 0}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:pointer-events-none text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition cursor-pointer text-sm"
        >
          <FaFileCsv className="text-base" />
          <span>Export Filtered Logs</span>
        </button>
      </div>

      {/* Filter panel */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
          <FaFilter className="text-indigo-500 text-xs" />
          Filter Queries
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Subject Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Course</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
            >
              <option value="All">All Courses</option>
              {subjects.map(sub => (
                <option key={sub.code} value={sub.code}>{sub.code} - {sub.name}</option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Status Filter */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
            >
              <option value="All">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
            </select>
          </div>

          {/* Search box */}
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student Query</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <FaSearch className="text-[10px]" />
              </span>
              <input
                type="text"
                placeholder="Search name or roll..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-8 pr-3 text-xs focus:outline-none focus:border-indigo-500 transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Subject</th>
                <th className="py-4 px-6">Student</th>
                <th className="py-4 px-6">Roll No</th>
                <th className="py-4 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.map((log, idx) => {
                const badgeColor = 
                  log.status === "Present" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                  log.status === "Late" ? "bg-amber-50 text-amber-600 border-amber-100" :
                  "bg-rose-50 text-rose-600 border-rose-100";

                return (
                  <tr key={idx} className="hover:bg-slate-50/30 transition">
                    <td className="py-3.5 px-6 font-semibold text-slate-500 flex items-center gap-2">
                      <FaCalendarAlt className="text-slate-400 text-[10px]" />
                      <span>{log.date}</span>
                    </td>
                    <td className="py-3.5 px-6 font-bold text-slate-700 truncate max-w-xs">{log.subject}</td>
                    <td className="py-3.5 px-6 font-semibold text-slate-800">{log.studentName}</td>
                    <td className="py-3.5 px-6 text-slate-500">{log.rollNo}</td>
                    <td className="py-3.5 px-6 text-right">
                      <span className={`inline-block px-2.5 py-1 rounded-md border font-black ${badgeColor}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 font-medium">No logs matched your criteria.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default AttendanceReports;