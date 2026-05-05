import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "block p-2 rounded bg-blue-600 text-white"
      : "block p-2 rounded hover:bg-gray-700";

  return (
    <div className="w-64 bg-gray-900 text-white h-screen">
      <h2 className="p-4 text-xl font-bold">EduConnect</h2>

      <ul className="space-y-2 p-4">
        <li>
          <NavLink to="/admin/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/users" className={linkClass}>
            Users
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/categories" className={linkClass}>
            Categories
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/courses" className={linkClass}>
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/instructors" className={linkClass}>
            Instructors
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/enrollments" className={linkClass}>
            Enrollments
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/payments" className={linkClass}>
            Payments
          </NavLink>
        </li>

            <li>
          <NavLink to="/admin/contents" className={linkClass}>
            Contents
          </NavLink>
        </li>

     
      </ul>
    </div>
  );
};

export default Sidebar;