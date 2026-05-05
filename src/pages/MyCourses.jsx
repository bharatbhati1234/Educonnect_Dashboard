import { useEffect, useState } from "react";
import { getMyCourses } from "../services/enrollmentService";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await getMyCourses();
      setCourses(res.data.courses);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Courses</h1>

      {courses.map((c) => (
        <div key={c._id} className="border p-3 mb-3">
          <h2>{c.course.title}</h2>
          <p>Progress: {c.progress}%</p>
        </div>
      ))}
    </div>
  );
};

export default MyCourses;