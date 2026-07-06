import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaPlusCircle, FaTimes, FaGraduationCap, FaUserTie, FaBook, FaCalendarAlt } from "react-icons/fa";

const AdminPanel = () => {
  const { students, subjects, logout } = useApp();
  const navigate = useNavigate();

  const [showAddSubjectModal, setShowAddSubjectModal] = useState(false);
  const [newSub, setNewSub] = useState({ code: "", name: "", teacher: "" });

  const handleAddSubjectSubmit = (e) => {
    e.preventDefault();
    if (!newSub.code || !newSub.name || !newSub.teacher) {
      alert("Please fill in all fields.");
      return;
    }
    // Add to context
    subjects.push({
      code: newSub.code,
      name: newSub.name,
      teacher: newSub.teacher,
      classesHeld: 0
    });
    // Reset state & close
    setNewSub({ code: "", name: "", teacher: "" });
    setShowAddSubjectModal(false);
  };

  const handleLogoutClick = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      
      {/* Admin Navbar */}
      <header className="bg-slate-900 text-white px-6 py-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white font-extrabold text-xl flex items-center justify-center shadow">
              A
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">Admin Operations Panel</h1>
              <p className="text-xs text-purple-300 font-semibold uppercase tracking-wider mt-0.5">
                Centralized Systems Control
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

      {/* Admin Workspace */}
      <main className="max-w-7xl mx-auto px-6 mt-8 space-y-8">
        
        {/* Core Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Registered Students</p>
            <h3 className="text-3xl font-black text-slate-850 mt-2">{students.length}</h3>
          </div>

          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Curriculum Subjects</p>
            <h3 className="text-3xl font-black text-slate-850 mt-2">{subjects.length}</h3>
          </div>

          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-20 h-20 bg-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Authorized Lecturers</p>
            <h3 className="text-3xl font-black text-slate-850 mt-2">6</h3>
          </div>
        </div>

        {/* Quick controls options */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-800 mb-6">Administrative Shortcuts</h2>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setShowAddSubjectModal(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow shadow-indigo-600/10 active:scale-[0.98] transition cursor-pointer text-xs"
            >
              <FaPlusCircle />
              Add Course Subject
            </button>

            <button
              onClick={() => navigate("/sessions")}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-white px-5 py-3 rounded-xl font-semibold active:scale-[0.98] transition cursor-pointer text-xs"
            >
              <FaCalendarAlt />
              Session Configurations
            </button>
          </div>
        </div>

        {/* Subjects Registry Table */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-800 mb-4">Curriculum Registry</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Code</th>
                  <th className="pb-3 pr-4">Subject Name</th>
                  <th className="pb-3 text-right">Instructor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-slate-50/50 transition">
                    <td className="py-3 pr-4 font-bold text-slate-400">{sub.code}</td>
                    <td className="py-3 pr-4 font-semibold text-slate-700">{sub.name}</td>
                    <td className="py-3 text-right text-slate-500">{sub.teacher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* Add Subject Modal */}
      {showAddSubjectModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 max-w-md w-full relative">
            <button
              onClick={() => setShowAddSubjectModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-800 transition"
            >
              <FaTimes />
            </button>

            <h2 className="text-xl font-extrabold text-slate-800 mb-5 flex items-center gap-2">
              <FaBook className="text-indigo-600" />
              Add Course Directory
            </h2>

            <form onSubmit={handleAddSubjectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Course Code
                </label>
                <input
                  type="text"
                  placeholder="e.g. CSE306"
                  value={newSub.code}
                  onChange={(e) => setNewSub(prev => ({ ...prev, code: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition"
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
                  value={newSub.name}
                  onChange={(e) => setNewSub(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition"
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
                  value={newSub.teacher}
                  onChange={(e) => setNewSub(prev => ({ ...prev, teacher: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition"
                  required
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddSubjectModal(false)}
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

    </div>
  );
};

export default AdminPanel;