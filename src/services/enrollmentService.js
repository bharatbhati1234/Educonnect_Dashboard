import API from "./api";

// ENROLL
export const enrollCourse = (courseId) =>
  API.post("/enrollments/enroll", { courseId });

// GET MY COURSES
export const getMyCourses = () =>
  API.get("/enrollments/my-courses");

// GET COURSE STUDENTS
export const getCourseStudents = (courseId) =>
  API.get(`/enrollments/course-students/${courseId}`);

// MARK LESSON COMPLETE
export const markLessonComplete = (data) =>
  API.post("/enrollments/complete-lesson", data);

// GET PROGRESS
export const getProgress = (courseId) =>
  API.get(`/enrollments/progress/${courseId}`);