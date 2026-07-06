import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaUser, FaBell, FaCalendarAlt } from "react-icons/fa";

function Navbar() {
  const { currentUser, logout, activeSession, activeSemester } = useApp();
  const navigate = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleSignOut = () => {
    logout();
    navigate("/login");
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin": return "bg-purple-100 text-purple-700 border-purple-200";
      case "student": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      default: return "bg-indigo-100 text-indigo-700 border-indigo-200";
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-6 py-4 flex justify-between items-center">
      {/* Left: Brand / Academic Info */}
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
          Aura Attendance
        </h1>
        <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200/40">
          <FaCalendarAlt />
          <span>{activeSession}</span>
          <span className="text-slate-300">•</span>
          <span>{activeSemester}</span>
        </div>
      </div>

      {/* Right: User Menu */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center text-slate-500 hover:text-slate-800">
          <FaBell className="text-lg" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile Card */}
        {currentUser && (
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-100 transition-colors text-left focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center shadow shadow-indigo-500/10">
                {currentUser.name ? currentUser.name.charAt(0) : "U"}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800 leading-tight">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">
                  {currentUser.email}
                </p>
              </div>
            </button>

            {/* Dropdown menu */}
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200/80 rounded-2xl shadow-xl py-2 z-50 animate-float" style={{ animationDuration: '3s' }}>
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs text-slate-400">Current Role</p>
                  <span className={`inline-block text-[10px] font-extrabold uppercase tracking-wide border px-2 py-0.5 rounded-md mt-1 ${getRoleBadgeColor(currentUser.role)}`}>
                    {currentUser.role}
                  </span>
                </div>
                
                <button
                  onClick={() => { setShowProfileDropdown(false); navigate("/profile"); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors flex items-center gap-2.5"
                >
                  <FaUser className="text-slate-400 text-xs" />
                  View Profile
                </button>

                <button
                  onClick={handleSignOut}
                  className="w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-2.5 border-t border-slate-100"
                >
                  <FaSignOutAlt className="text-rose-400 text-xs" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;