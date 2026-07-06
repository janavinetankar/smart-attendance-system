import React from "react";
import { useNavigate } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-rose-600 rounded-full blob-glow animate-float"></div>
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-indigo-600 rounded-full blob-glow animate-float" style={{ animationDelay: "-3s" }}></div>

      <div className="glass-dark border border-slate-800 rounded-3xl p-8 max-w-md w-full text-center relative z-10 space-y-6">
        <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center text-3xl mx-auto animate-pulse">
          <FaExclamationTriangle />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white">404</h1>
          <h2 className="text-lg font-bold text-slate-200">Page Not Found</h2>
          <p className="text-slate-400 text-xs leading-relaxed">
            The requested path does not exist or you do not have sufficient administrative privileges to view this section.
          </p>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl py-3 text-xs font-semibold hover:from-indigo-600 hover:to-purple-700 transition cursor-pointer"
        >
          Return to Portal Login
        </button>
      </div>
    </div>
  );
}

export default NotFound;