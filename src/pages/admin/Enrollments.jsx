import { useEffect, useState } from "react";
import API from "../../services/api";

const Enrollments = () => {
  const [data, setData] = useState([]);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null); // ✅ added

  const fetchEnrollments = async () => {
    try {
      const res = await API.get("/enrollments/all"); // ✅ FIXED
      setData(res.data.enrollments);
      console.log("ENROLLMENTS:", res.data.enrollments);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Enrollments</h1>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th>User</th>
            <th>Course</th>
            <th>Progress</th>
            <th>Action</th> {/* ✅ added */}
          </tr>
        </thead>

        <tbody>
          {data.map((e) => (
            <tr key={e._id} className="text-center border-t">
              <td>{e.user?.name || "No User"}</td>
              <td>{e.course?.title || "No Course"}</td>
              <td>{e.progress}%</td>

              {/* ✅ VIEW BUTTON */}
              <td>
                <button
                  onClick={() => setSelectedEnrollment(e)}
                  className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ VIEW MODAL */}
      {selectedEnrollment && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          
          <div className="bg-white w-[400px] p-5 rounded">

            <h2 className="text-xl font-bold mb-4">Enrollment Details</h2>

            <p><b>User:</b> {selectedEnrollment.user?.name}</p>
            <p><b>Email:</b> {selectedEnrollment.user?.email}</p>
            <p><b>Course:</b> {selectedEnrollment.course?.title || "No Course"}</p>
            <p><b>Progress:</b> {selectedEnrollment.progress}%</p>

            <p className="mt-2">
              <b>Completed Lessons:</b> {selectedEnrollment.completedLessons?.length || 0}
            </p>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedEnrollment(null)}
                className="bg-gray-600 text-white px-3 py-1 rounded"
              >
                Close
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Enrollments;