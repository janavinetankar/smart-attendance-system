import React, { useState } from "react";
import MainLayout from "../../components/layout/MainLayout";
import { useApp } from "../../context/AppContext";
import { FaUser, FaEnvelope, FaBuilding, FaIdCard, FaCheckCircle, FaUserEdit } from "react-icons/fa";

function Profile() {
  const { currentUser } = useApp();
  const [name, setName] = useState(currentUser?.name || "Dr. Rahul Dev");
  const [email, setEmail] = useState(currentUser?.email || "teacher@aura.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  const getInitials = (n) => {
    return n.split(" ").map(x => x.charAt(0)).join("").toUpperCase();
  };

  return (
    <MainLayout>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">User Profile</h1>
        <p className="text-slate-500 mt-1 text-sm">View details, academic assignments, and personal credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Avatar Card */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm text-center flex flex-col justify-between">
          <div className="py-4">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-extrabold text-3xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/15">
              {getInitials(name)}
            </div>
            
            <h2 className="text-xl font-extrabold text-slate-800 mt-5">{name}</h2>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest bg-indigo-50 text-indigo-700 border border-indigo-150 px-3 py-1 rounded-full mt-2">
              {currentUser?.role || "Teacher"}
            </span>

            <div className="mt-8 space-y-4 text-left text-xs font-semibold text-slate-500 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3">
                <FaBuilding className="text-slate-400 text-sm" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold">Department</p>
                  <p className="text-slate-700 mt-0.5">{currentUser?.department || "School of Computing"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaIdCard className="text-slate-400 text-sm" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold">Employee ID</p>
                  <p className="text-slate-700 mt-0.5">{currentUser?.role === "student" ? "STU_2026_993" : "EMP_2026_042"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 text-left text-xs">
            <p className="text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-2">Performance stats</p>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Academic Standing:</span>
              <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Exemplary</span>
            </div>
          </div>
        </div>

        {/* Right Side: Account Settings Info Edit */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-800 mb-6 flex items-center gap-2">
            <FaUserEdit className="text-indigo-500" />
            Edit Profile Contact Details
          </h3>

          {isSaved && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2">
              <FaCheckCircle className="text-emerald-500" />
              <span>Your profile contact information was successfully saved!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <FaUser className="text-xs" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <FaEnvelope className="text-xs" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Contact Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Academic Role
                </label>
                <input
                  type="text"
                  value={currentUser?.role === "student" ? "Student Practitioner" : "Lecturer / Section Head"}
                  disabled
                  className="w-full bg-slate-100 border border-slate-200 text-slate-400 rounded-xl py-3 px-4 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 flex justify-end">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/10 active:scale-[0.98] transition cursor-pointer text-xs"
              >
                Save Profile Changes
              </button>
            </div>
          </form>
        </div>

      </div>
    </MainLayout>
  );
}

export default Profile;