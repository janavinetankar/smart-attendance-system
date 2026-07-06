import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

const initialStudents = [
  { id: 1, name: "Rahul Sharma", rollNo: "CSE101", department: "Computer Science", semester: "Semester 5", email: "rahul@gmail.com" },
  { id: 2, name: "Priya Patel", rollNo: "CSE102", department: "Computer Science", semester: "Semester 5", email: "priya@gmail.com" },
  { id: 3, name: "Amit Verma", rollNo: "CSE103", department: "Computer Science", semester: "Semester 5", email: "amit@gmail.com" },
  { id: 4, name: "Sneha Reddy", rollNo: "CSE104", department: "Computer Science", semester: "Semester 5", email: "sneha@gmail.com" },
  { id: 5, name: "Vikram Singh", rollNo: "CSE105", department: "Computer Science", semester: "Semester 5", email: "vikram@gmail.com" },
  { id: 6, name: "Ananya Sen", rollNo: "CSE106", department: "Computer Science", semester: "Semester 5", email: "ananya@gmail.com" },
  { id: 7, name: "Rohan Gupta", rollNo: "CSE107", department: "Computer Science", semester: "Semester 5", email: "rohan@gmail.com" },
  { id: 8, name: "Pooja Rao", rollNo: "CSE108", department: "Computer Science", semester: "Semester 5", email: "pooja@gmail.com" },
  { id: 9, name: "Neha Joshi", rollNo: "CSE109", department: "Computer Science", semester: "Semester 5", email: "neha@gmail.com" },
  { id: 10, name: "Aditya Nair", rollNo: "CSE110", department: "Computer Science", semester: "Semester 5", email: "aditya@gmail.com" },
  { id: 11, name: "Rohit Kumar", rollNo: "CSE111", department: "Information Technology", semester: "Semester 5", email: "rohit@gmail.com" },
  { id: 12, name: "Simran Kaur", rollNo: "CSE112", department: "Information Technology", semester: "Semester 5", email: "simran@gmail.com" }
];

const initialSubjects = [
  { code: "CSE301", name: "Computer Networks", teacher: "Dr. Rahul Dev", classesHeld: 24 },
  { code: "CSE302", name: "Database Management Systems", teacher: "Prof. S. R. Sen", classesHeld: 28 },
  { code: "CSE303", name: "Software Engineering", teacher: "Ms. Priya Mehta", classesHeld: 20 },
  { code: "CSE304", name: "Theory of Computation", teacher: "Dr. Amit Roy", classesHeld: 22 },
  { code: "CSE305", name: "Artificial Intelligence", teacher: "Dr. A. K. Verma", classesHeld: 18 }
];

const initialSessions = ["Academic Session 2025-26", "Academic Session 2026-27"];

// Generate some mock logs for the past 4 days to make charts populated
const generateMockLogs = () => {
  const logs = [];
  const dates = ["2026-07-01", "2026-07-02", "2026-07-03", "2026-07-04"];
  let logId = 1;

  dates.forEach(date => {
    initialSubjects.forEach(subject => {
      const records = {};
      initialStudents.forEach(student => {
        // Randomize status: 80% Present, 10% Late, 10% Absent
        const rand = Math.random();
        if (rand < 0.8) {
          records[student.id] = "Present";
        } else if (rand < 0.9) {
          records[student.id] = "Late";
        } else {
          records[student.id] = "Absent";
        }
      });

      logs.push({
        id: logId++,
        date,
        subjectCode: subject.code,
        session: "Academic Session 2025-26",
        semester: "Semester 5",
        records
      });
    });
  });

  return logs;
};

export const AppProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("aura_students");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem("aura_subjects");
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem("aura_sessions");
    return saved ? JSON.parse(saved) : initialSessions;
  });

  const [activeSession, setActiveSession] = useState(() => {
    return localStorage.getItem("aura_active_session") || "Academic Session 2025-26";
  });

  const [activeSemester, setActiveSemester] = useState(() => {
    return localStorage.getItem("aura_active_semester") || "Semester 5";
  });

  const [attendanceLogs, setAttendanceLogs] = useState(() => {
    const saved = localStorage.getItem("aura_attendance_logs");
    return saved ? JSON.parse(saved) : generateMockLogs();
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("aura_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || null;
  });

  const [warningThreshold, setWarningThreshold] = useState(() => {
    const saved = localStorage.getItem("aura_warning_threshold");
    return saved ? parseInt(saved, 10) : 75;
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("aura_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("aura_subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("aura_sessions", JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem("aura_active_session", activeSession);
  }, [activeSession]);

  useEffect(() => {
    localStorage.setItem("aura_active_semester", activeSemester);
  }, [activeSemester]);

  useEffect(() => {
    localStorage.setItem("aura_attendance_logs", JSON.stringify(attendanceLogs));
  }, [attendanceLogs]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("aura_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("aura_user");
    }
  }, [currentUser]);

  useEffect(() => {
    if (role) {
      localStorage.setItem("role", role);
    } else {
      localStorage.removeItem("role");
    }
  }, [role]);

  useEffect(() => {
    localStorage.setItem("aura_warning_threshold", warningThreshold.toString());
  }, [warningThreshold]);

  // Actions
  const handleLogin = (userEmail, userRole, name = "") => {
    const defaultNames = {
      teacher: "Dr. Rahul Dev",
      admin: "Administrator",
      student: "Rahul Sharma"
    };

    const userObj = {
      email: userEmail || `${userRole}@aura.com`,
      role: userRole,
      name: name || defaultNames[userRole] || "User",
      department: userRole === "student" ? "Computer Science" : "School of Computing"
    };

    setCurrentUser(userObj);
    setRole(userRole);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setRole(null);
    localStorage.removeItem("role");
    localStorage.removeItem("aura_user");
  };

  const addStudent = (student) => {
    setStudents(prev => [
      ...prev,
      {
        ...student,
        id: prev.length > 0 ? Math.max(...prev.map(s => s.id)) + 1 : 1
      }
    ]);
  };

  const addSubject = (subject) => {
    setSubjects(prev => [...prev, { ...subject, classesHeld: 0 }]);
  };

  const addSession = (sessionName) => {
    if (!sessions.includes(sessionName)) {
      setSessions(prev => [...prev, sessionName]);
    }
  };

  const saveAttendance = (date, subjectCode, records) => {
    // Increment classesHeld for this subject
    setSubjects(prevSubjects =>
      prevSubjects.map(sub =>
        sub.code === subjectCode ? { ...sub, classesHeld: sub.classesHeld + 1 } : sub
      )
    );

    setAttendanceLogs(prevLogs => {
      // Check if there is already a log for this date and subject
      const existingIndex = prevLogs.findIndex(
        log => log.date === date && log.subjectCode === subjectCode
      );

      const newLog = {
        date,
        subjectCode,
        session: activeSession,
        semester: activeSemester,
        records
      };

      if (existingIndex > -1) {
        // Update existing log
        const updated = [...prevLogs];
        updated[existingIndex] = {
          ...updated[existingIndex],
          records
        };
        return updated;
      } else {
        // Create new log with unique id
        const newId = prevLogs.length > 0 ? Math.max(...prevLogs.map(l => l.id || 0)) + 1 : 1;
        return [...prevLogs, { id: newId, ...newLog }];
      }
    });
  };

  // Helper to calculate student overall statistics
  const getStudentStats = (studentId) => {
    let present = 0;
    let absent = 0;
    let late = 0;
    let total = 0;

    attendanceLogs.forEach(log => {
      if (log.records && log.records[studentId]) {
        total++;
        const status = log.records[studentId];
        if (status === "Present") present++;
        else if (status === "Late") late++;
        else if (status === "Absent") absent++;
      }
    });

    const attendanceRate = total > 0 ? Math.round(((present + late * 0.5) / total) * 100) : 100;

    return {
      present,
      absent,
      late,
      total,
      attendanceRate
    };
  };

  // Helper to calculate student subject-wise statistics
  const getStudentSubjectStats = (studentId, subjectCode) => {
    let present = 0;
    let absent = 0;
    let late = 0;
    let total = 0;

    attendanceLogs.forEach(log => {
      if (log.subjectCode === subjectCode && log.records && log.records[studentId]) {
        total++;
        const status = log.records[studentId];
        if (status === "Present") present++;
        else if (status === "Late") late++;
        else if (status === "Absent") absent++;
      }
    });

    const attendanceRate = total > 0 ? Math.round(((present + late * 0.5) / total) * 100) : 100;

    return {
      present,
      absent,
      late,
      total,
      attendanceRate
    };
  };

  return (
    <AppContext.Provider
      value={{
        students,
        subjects,
        sessions,
        activeSession,
        activeSemester,
        attendanceLogs,
        currentUser,
        role,
        warningThreshold,
        setActiveSession,
        setActiveSemester,
        setWarningThreshold,
        login: handleLogin,
        logout: handleLogout,
        addStudent,
        addSubject,
        addSession,
        saveAttendance,
        getStudentStats,
        getStudentSubjectStats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
