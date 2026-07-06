import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaBook, FaPlusCircle, FaTimes, FaUserTie, FaClock, FaIdCard } from "react-icons/fa";

function Subjects() {
  const { subjects, addSubject } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubject, setNewSubject] = useState({
    code: "",
    name: "",
    teacher: ""
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newSubject.code || !newSubject.name || !newSubject.teacher) {
      alert("Please fill in all fields.");
      return;
    }
    addSubject(newSubject);
    setNewSubject({ code: "", name: "", teacher: "" });
    setShowAddModal(false);
  };

  // Mock schedule times for design aesthetics
  const scheduleTimes = [
    { day: "Monday", time: "09:00 AM - 10:30 AM", room: "Room 302" },
    { day: "Tuesday", time: "11:00 AM - 12:30 PM", room: "Lab A" },
    { day: "Wednesday", time: "02:00 PM - 03:30 PM", room: "Room 302" },
    { day: "Thursday", time: "09:00 AM - 10:30 AM", room: "Room 104" },
    { day: "Friday", time: "11:00 AM - 12:30 PM", room: "Lab A" }
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Assigned Subjects</h1>
          <p className="text-slate-500 mt-1 text-sm">Manage curriculum details, instructor tags, and lecture hours.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition cursor-pointer text-sm"
        >
          <FaPlusCircle />
          <span>Add Course Directory</span>
        </button>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((sub, idx) => (
          <div key={sub.code} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-16 h-16 bg-indigo-50/50 rounded-tl-full -z-10 group-hover:scale-125 transition-transform"></div>
            
            <div className="flex justify-between items-start gap-4">
              <span className="text-[10px] font-extrabold uppercase bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-100">
                {sub.code}
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                Sessions: {sub.classesHeld || 0}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-800 mt-4 leading-tight group-hover:text-indigo-600 transition-colors">
              {sub.name}
            </h3>

            <div className="mt-5 space-y-2 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <FaUserTie className="text-slate-400 text-xs" />
                <span>Instructor: {sub.teacher}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="text-slate-400 text-xs" />
                <span>Weekly Schedule: {scheduleTimes[idx % scheduleTimes.length].day} ({scheduleTimes[idx % scheduleTimes.length].time})</span>
              </div>
              <div className="flex items-center gap-2">
                <FaIdCard className="text-slate-400 text-xs" />
                <span>Venue: {scheduleTimes[idx % scheduleTimes.length].room}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Course Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 max-w-md w-full relative animate-float" style={{ animationDuration: '4s' }}>
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-800 transition"
            >
              <FaTimes />
            </button>

            <h2 className="text-xl font-extrabold text-slate-800 mb-5 flex items-center gap-2">
              <FaBook className="text-indigo-600" />
              Add Course Directory
            </h2>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Course Code
                </label>
                <input
                  type="text"
                  placeholder="e.g. CSE306"
                  value={newSubject.code}
                  onChange={(e) => setNewSubject(prev => ({ ...prev, code: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Subject Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Operating Systems"
                  value={newSubject.name}
                  onChange={(e) => setNewSubject(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Assigned Instructor
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. A. K. Verma"
                  value={newSubject.teacher}
                  onChange={(e) => setNewSubject(prev => ({ ...prev, teacher: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                  required
                />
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
                  Save Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

export default Subjects;