import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "../../firebase/firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("teacher");

  const navigate = useNavigate();

  // Teacher/Admin Login
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      localStorage.setItem("role", role);

      if (role === "teacher") {
        navigate("/teacher-dashboard");
      } else if (role === "admin") {
        navigate("/admin");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Student Login
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);

      localStorage.setItem("role", "student");

      navigate("/student/1");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-96">

        <h1 className="text-2xl font-bold text-center mb-6">
          Smart Attendance System
        </h1>

        {/* Role Selection */}
        <select
          className="w-full border p-3 rounded mb-6"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
          <option value="student">Student</option>
        </select>

        {/* Teacher/Admin Login */}
        {role !== "student" && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded mb-4"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded mb-4"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
            >
              Login
            </button>
          </>
        )}

        {/* Student Login */}
        {role === "student" && (
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-red-500 text-white p-3 rounded hover:bg-red-600"
          >
            Continue with Google
          </button>
        )}

      </div>
    </div>
  );
}

export default Login;