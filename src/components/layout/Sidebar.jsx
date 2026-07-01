import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen">
      <nav className="flex flex-col p-4 gap-2">

        <NavLink to="/teacher-dashboard">
          Teacher Dashboard
        </NavLink>

        <NavLink to="/students">
          Students
        </NavLink>

        <NavLink to="/attendance">
          Attendance
        </NavLink>

        <NavLink to="/attendance-reports">
          Reports
        </NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;