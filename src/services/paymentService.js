import API from "./api";

// create order
export const createOrder = (courseId) =>
  API.post("/payment/create-order", { courseId });

// verify payment
export const verifyPayment = (data) =>
  API.post("/payment/verify-payment", data);