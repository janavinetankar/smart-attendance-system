import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute";

// Public Page
import Login from "../pages/Login/Login";

// Teacher Pages
import Dashboard from "../pages/Dashboard/Dashboard";
import Students from "../pages/Students/Students";
import Attendance from "../pages/Attendance/Attendance";
import Subjects from "../pages/Subjects/Subjects";
import Reports from "../pages/Reports/Reports";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import TeacherDashboard from "../pages/TeacherDashboard/TeacherDashboard";
import AttendanceReports from "../pages/AttendanceReports/AttendanceReports";

// Student Page
import { StudentProfile } from "../pages/StudentProfile/StudentProfile";

// Admin Pages
import AdminPanel from "../pages/AdminPanel/AdminPanel";
import { SessionManagement } from "../pages/SessionManagement/SessionManagement";

// 404 Page
import NotFound from "../pages/NotFound/NotFound";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* ===================== TEACHER ROUTES ===================== */}
        <Route element={<ProtectedRoute allowedRoles={["teacher"]} />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/attendance-reports" element={<AttendanceReports />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

        </Route>

        {/* ===================== STUDENT ROUTES ===================== */}
        <Route element={<ProtectedRoute allowedRoles={["student"]} />}>

          <Route path="/student/:id" element={<StudentProfile />} />

        </Route>

        {/* ===================== ADMIN ROUTES ===================== */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>

          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/sessions" element={<SessionManagement />} />

        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;