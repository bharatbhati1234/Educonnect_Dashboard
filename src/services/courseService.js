import API from "./api";

// GET ALL
export const getCourses = () => API.get("/getcourses");

// CREATE (FORM-DATA)
export const createCourse = (formData) =>
  API.post("/createcourse", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// UPDATE
export const updateCourse = (id, formData) =>
  API.put(`/updatecoursebyid/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// DELETE
export const deleteCourse = (id) =>
  API.delete(`/deletecoursebyid/${id}`);