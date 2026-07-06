import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  FaThLarge,
  FaUserGraduate,
  FaCheckSquare,
  FaBook,
  FaChartBar,
  FaUser,
  FaCog,
  FaListUl,
  FaShieldAlt
} from "react-icons/fa";

function Sidebar() {
  const { role, currentUser } = useApp();

  const activeStyle = "flex items-center gap-3.5 px-4.5 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/15 transition-all text-sm";
  const inactiveStyle = "flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-slate-400 hover:bg-slate-800/60 hover:text-white transition-all text-sm";

  const renderNavLinks = () => {
    switch (role) {
      case "teacher":
        return (
          <>
            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Overview
            </div>
            <NavLink to="/" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaThLarge className="text-base" />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/teacher-dashboard" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaShieldAlt className="text-base" />
              <span>Teacher Stats</span>
            </NavLink>

            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Management
            </div>
            <NavLink to="/attendance" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaCheckSquare className="text-base" />
              <span>Take Attendance</span>
            </NavLink>
            <NavLink to="/students" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaUserGraduate className="text-base" />
              <span>Students Directory</span>
            </NavLink>
            <NavLink to="/subjects" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaBook className="text-base" />
              <span>Subjects Info</span>
            </NavLink>

            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Analysis
            </div>
            <NavLink to="/attendance-reports" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaChartBar className="text-base" />
              <span>Attendance Reports</span>
            </NavLink>

            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Account
            </div>
            <NavLink to="/profile" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaUser className="text-base" />
              <span>My Profile</span>
            </NavLink>
            <NavLink to="/settings" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaCog className="text-base" />
              <span>Settings</span>
            </NavLink>
          </>
        );

      case "admin":
        return (
          <>
            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Admin Controls
            </div>
            <NavLink to="/admin" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaShieldAlt className="text-base" />
              <span>Admin Panel</span>
            </NavLink>
            <NavLink to="/sessions" className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaListUl className="text-base" />
              <span>Session Management</span>
            </NavLink>
          </>
        );

      case "student":
        const studentId = 1; // Default mapped ID
        return (
          <>
            <div className="px-4 py-2 mt-4 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
              Student Panel
            </div>
            <NavLink to={`/student/${studentId}`} className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}>
              <FaUser className="text-base" />
              <span>My Attendance</span>
            </NavLink>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-white min-h-[calc(100vh-73px)] hidden md:block">
      <div className="p-4 flex flex-col gap-4">
        {/* User Mini Banner */}
        <div className="p-4 bg-slate-850 border border-slate-800/80 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-650 flex items-center justify-center font-bold text-indigo-200">
            {role ? role.charAt(0).toUpperCase() : "?"}
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Signed In As</p>
            <p className="text-sm font-bold text-white capitalize">{role || "Guest"}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1.5 mt-2">
          {renderNavLinks()}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;