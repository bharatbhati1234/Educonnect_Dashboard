import { useEffect, useState } from "react";
import API from "../../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalEnrollments: 0,
    totalRevenue: 0,
  });

  const [enrollments, setEnrollments] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/dashboard-stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchEnrollments = async () => {
    try {
      const res = await API.get("/enrollments/all");
      setEnrollments(res.data.enrollments || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchEnrollments();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-4">

        <div className="bg-blue-500 text-white p-4 rounded shadow">
          <h2>Users</h2>
          <p className="text-2xl">{stats.totalUsers}</p>
        </div>

        <div className="bg-green-500 text-white p-4 rounded shadow">
          <h2>Courses</h2>
          <p className="text-2xl">{stats.totalCourses}</p>
        </div>

        <div className="bg-purple-500 text-white p-4 rounded shadow">
          <h2>Enrollments</h2>
          <p className="text-2xl">{stats.totalEnrollments}</p>
        </div>

        <div className="bg-orange-500 text-white p-4 rounded shadow">
          <h2>Revenue</h2>
          <p className="text-2xl">₹{stats.totalRevenue}</p>
        </div>

      </div>

      {/* RECENT ENROLLMENTS */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">Recent Enrollments</h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th>User</th>
              <th>Course</th>
              <th>Progress</th>
            </tr>
          </thead>

          <tbody>
            {enrollments.slice(0, 5).map((e) => (
              <tr key={e._id} className="text-center border-t">
                <td>{e.user?.name || "No User"}</td>
                <td>{e.course?.title || "No Course"}</td>
                <td>{e.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;