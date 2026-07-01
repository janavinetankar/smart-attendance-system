import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {
  const currentUserRole = localStorage.getItem("role");

  if (!currentUserRole) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUserRole)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;