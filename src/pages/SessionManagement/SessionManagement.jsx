import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaPlusCircle, FaChevronLeft, FaCheck } from "react-icons/fa";

export const SessionManagement = () => {
  const { sessions, activeSession, setActiveSession, addSession } = useApp();
  const [newSessionName, setNewSessionName] = useState("");
  const navigate = useNavigate();

  const handleAddSession = (e) => {
    e.preventDefault();
    if (!newSessionName.trim()) return;
    addSession(newSessionName);
    setNewSessionName("");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar */}
      <header className="bg-slate-900 text-white px-6 py-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin")}
              className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-750 transition flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
            >
              <FaChevronLeft />
            </button>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">Academic Sessions</h1>
              <p className="text-xs text-slate-400">Manage school years and terms</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 mt-8 space-y-8">
        
        {/* Active Session Indicator */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-800 mb-4 flex items-center gap-2">
            <FaCalendarAlt className="text-indigo-500" />
            Set Active System Session
          </h2>
          
          <div className="space-y-3">
            {sessions.map((sess) => (
              <button
                key={sess}
                onClick={() => setActiveSession(sess)}
                className={`w-full flex justify-between items-center p-4 rounded-2xl border transition-all cursor-pointer ${
                  activeSession === sess
                    ? "bg-indigo-50 border-indigo-200 text-indigo-800 font-bold"
                    : "bg-white border-slate-250 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span className="text-sm">{sess}</span>
                {activeSession === sess && (
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">
                    <FaCheck />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Create Session Form */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h2 className="text-base font-extrabold text-slate-800 mb-4 flex items-center gap-2">
            <FaPlusCircle className="text-indigo-500" />
            Create Academic Session
          </h2>

          <form onSubmit={handleAddSession} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="e.g. Academic Session 2027-28"
              value={newSessionName}
              onChange={(e) => setNewSessionName(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition"
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow shadow-indigo-600/10 active:scale-[0.98] transition cursor-pointer text-xs"
            >
              Add Session
            </button>
          </form>
        </div>

      </main>
    </div>
  );
};
export default SessionManagement;