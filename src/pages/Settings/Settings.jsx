import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaSlidersH, FaBell, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

function Settings() {
  const {
    warningThreshold,
    setWarningThreshold,
    sessions,
    activeSession,
    setActiveSession,
    activeSemester,
    setActiveSemester
  } = useApp();

  const [savedMsg, setSavedMsg] = useState(false);
  const [notifWarning, setNotifWarning] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => {
      setSavedMsg(false);
    }, 3000);
  };

  return (
    <MainLayout>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">System Settings</h1>
        <p className="text-slate-500 mt-1 text-sm">Configure system configurations, global thresholds, and alert notifications.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {savedMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2">
            <FaCheckCircle className="text-emerald-500 text-sm" />
            <span>Settings saved successfully! Global thresholds updated.</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Threshold & Session */}
          <div className="space-y-6">
            
            {/* Box: Threshold Settings */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <FaSlidersH className="text-indigo-500 text-sm" />
                Attendance Warnings
              </h3>
              <p className="text-slate-400 text-xs">
                Define the minimum required attendance percentage before students receive low-attendance warning tags.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-500">Compliance Limit:</span>
                  <span className="text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded text-sm font-black">
                    {warningThreshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  value={warningThreshold}
                  onChange={(e) => setWarningThreshold(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                  <span>50%</span>
                  <span>75% (Std)</span>
                  <span>95%</span>
                </div>
              </div>
            </div>

            {/* Box: Active Academic Session */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <FaCalendarAlt className="text-indigo-500 text-sm" />
                Academic Term
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Session</label>
                  <select
                    value={activeSession}
                    onChange={(e) => setActiveSession(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
                  >
                    {sessions.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Semester</label>
                  <select
                    value={activeSemester}
                    onChange={(e) => setActiveSemester(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-indigo-500 transition"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Semester 5">Semester 5</option>
                    <option value="Semester 6">Semester 6</option>
                  </select>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Notification Switches */}
          <div className="space-y-6">
            
            {/* Box: Notifications config */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <FaBell className="text-indigo-500 text-sm" />
                System Alerts & Notifications
              </h3>
              
              <div className="divide-y divide-slate-100 text-xs">
                
                {/* Switch: Low attendance */}
                <div className="py-4 flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800">Email Warning Alerts</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Send warnings automatically when student attendance drops below target.</p>
                  </div>
                  
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={notifWarning} 
                      onChange={() => setNotifWarning(!notifWarning)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                {/* Switch: Weekly reports */}
                <div className="py-4 flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800">Weekly Reports Delivery</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Deliver monthly performance reports to the dean's office email.</p>
                  </div>
                  
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={notifWeekly} 
                      onChange={() => setNotifWeekly(!notifWeekly)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition cursor-pointer text-xs"
          >
            Save All Configurations
          </button>
        </div>

      </form>
    </MainLayout>
  );
}

export default Settings;