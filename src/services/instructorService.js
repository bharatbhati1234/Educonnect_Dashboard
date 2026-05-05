import API from "./api";

// GET all instructors
export const getInstructors = () => API.get("/getinstructors");

// CREATE
export const createInstructor = (data) =>
  API.post("/createinstructor", data);

// UPDATE
export const updateInstructor = (id, data) =>
  API.put(`/updateinstructorbyid/${id}`, data);

// DELETE
export const deleteInstructor = (id) =>
  API.delete(`/deleteinstructorbyid/${id}`);