import MainLayout from "../../components/layout/MainLayout";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaUserGraduate,
} from "react-icons/fa";

function Dashboard() {
  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-green-500 text-white p-6 rounded-xl shadow">
          <FaCheckCircle className="text-4xl mb-4" />
          <h2 className="text-lg">Present</h2>
          <p className="text-3xl font-bold">120</p>
        </div>

        <div className="bg-red-500 text-white p-6 rounded-xl shadow">
          <FaTimesCircle className="text-4xl mb-4" />
          <h2 className="text-lg">Absent</h2>
          <p className="text-3xl font-bold">15</p>
        </div>

        <div className="bg-yellow-400 text-black p-6 rounded-xl shadow">
          <FaClock className="text-4xl mb-4" />
          <h2 className="text-lg">Late</h2>
          <p className="text-3xl font-bold">8</p>
        </div>

        <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
          <FaUserGraduate className="text-4xl mb-4" />
          <h2 className="text-lg">Students</h2>
          <p className="text-3xl font-bold">143</p>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;