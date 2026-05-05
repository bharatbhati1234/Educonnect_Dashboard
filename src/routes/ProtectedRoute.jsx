import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // agar login nahi hai → login page
  if (!user) {
    return <Navigate to="/login" />;
  }

  // agar login hai → access allow
  return children;
};

export default ProtectedRoute;