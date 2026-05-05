import { useEffect, useState } from "react";
import axios from "axios";

const Content = () => {
  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [lessons, setLessons] = useState([]);

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);

  const [loading, setLoading] = useState(false);

  // ✅ GET COURSES
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/getcourses");

      console.log("COURSES:", res.data);

      setCourses(res.data.courses || []);
    } catch (error) {
      console.log("COURSE ERROR:", error);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ GET SECTIONS
  const loadSections = async (courseId) => {
    try {
      setSelectedCourse(courseId);
      setSelectedSection(null);
      setLessons([]);

      const res = await axios.get(
        `http://localhost:5000/api/getsectionbycourseid/${courseId}`
      );

      console.log("SECTIONS:", res.data);

      setSections(res.data.sections || []);
    } catch (error) {
      console.log("SECTION ERROR:", error);
      setSections([]);
    }
  };

  // ✅ GET LESSONS
  const loadLessons = async (sectionId) => {
    try {
      setSelectedSection(sectionId);

      const res = await axios.get(
        `http://localhost:5000/api/getlessonbysectionid/${sectionId}`
      );

      console.log("LESSONS:", res.data);

      setLessons(res.data.lessons || []);
    } catch (error) {
      console.log("LESSON ERROR:", error);
      setLessons([]);
    }
  };

  return (
    <div className="flex h-screen p-4 gap-4">

      {/* COURSES */}
      <div className="w-1/3 border p-3 overflow-auto">
        <h2 className="font-bold mb-3">Courses</h2>

        {loading && <p>Loading...</p>}

        {courses.length === 0 && !loading && (
          <p className="text-gray-500">No courses found</p>
        )}

        {courses.map((c) => (
          <div
            key={c._id}
            onClick={() => loadSections(c._id)}
            className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${
              selectedCourse === c._id ? "bg-gray-300" : ""
            }`}
          >
            {c.title}
          </div>
        ))}
      </div>

      {/* SECTIONS */}
      <div className="w-1/3 border p-3 overflow-auto">
        <h2 className="font-bold mb-3">Sections</h2>

        {selectedCourse && sections.length === 0 && (
          <p className="text-gray-500">No sections found</p>
        )}

        {sections.map((s) => (
          <div
            key={s._id}
            onClick={() => loadLessons(s._id)}
            className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${
              selectedSection === s._id ? "bg-gray-300" : ""
            }`}
          >
            {s.title}
          </div>
        ))}
      </div>

      {/* LESSONS */}
      <div className="w-1/3 border p-3 overflow-auto">
        <h2 className="font-bold mb-3">Lessons</h2>

        {selectedSection && lessons.length === 0 && (
          <p className="text-gray-500">No lessons found</p>
        )}

        {lessons.map((l) => (
          <div key={l._id} className="p-2 border-b">
            🎥 {l.title}
          </div>
        ))}
      </div>

    </div>
  );
};

export default Content;