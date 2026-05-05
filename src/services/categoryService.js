import API from "./api";

// GET all categories
export const getCategories = () => API.get("/getcategories");

// CREATE category
export const createCategory = (data) =>
  API.post("/createcategory", data);

// UPDATE category
export const updateCategory = (id, data) =>
  API.put(`/updatecategorybyid/${id}`, data);

// DELETE category
export const deleteCategory = (id) =>
  API.delete(`/deletecategorybyid/${id}`);