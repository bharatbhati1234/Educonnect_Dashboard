import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Categories from "../pages/admin/Categories";
import Courses from "../pages/admin/Courses";
import Instructors from "../pages/admin/Instructors";
import CourseDetails from "../pages/CourseDetails";
import Enrollments from "../pages/admin/Enrollments";
import Payments from "../pages/admin/Payments";
import Content from "../pages/admin/Content";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* ✅ yaha sab relative path hone chahiye */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="categories" element={<Categories />} />
        <Route path="courses" element={<Courses />} />
        <Route path="instructors" element={<Instructors />} />

        {/* ❌ ye galat tha → /course/:id */}
        {/* ✅ sahi */}
        <Route path="course/:id" element={<CourseDetails />} />

        {/* ❌ ye galat tha → /admin/enrollments */}
        {/* ✅ sahi */}
        <Route path="enrollments" element={<Enrollments />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/content" element={<Content />} />

      </Route>

    </Routes>
  );
};

export default AppRoutes;