import API from "./api";

export const getUsers = () => API.get("/getallusers");

export const getSingleUser = (id) =>
  API.get(`/getsingleuserbyid/${id}`);

export const updateUser = (id, data) =>
  API.put(`/updateuserbyid/${id}`, data);

export const deleteUser = (id) =>
  API.delete(`/deleteuserbyid/${id}`);