import { useEffect, useState } from "react";
import { getUsers, deleteUser, updateUser } from "../../services/userService";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await getUsers();
      setUsers(data.users || data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Delete this user?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  const handleUpdate = async () => {
    try {
      await updateUser(editUser._id, {
        name: editUser.name,
        email: editUser.email,
        role: editUser.role,
      });

      setEditUser(null);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔍 SEARCH FILTER
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // 📄 PAGINATION
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users Management</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search user..."
        className="border p-2 mb-4 w-60"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LOADING */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="bg-white shadow rounded overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Joined</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user._id} className="border-t">

                    <td className="p-3">
                      <img
                        src={
                          user.profileImage ||
                          "https://via.placeholder.com/40"
                        }
                        className="w-10 h-10 rounded-full"
                      />
                    </td>

                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>

                    <td className="p-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-sm">
                        {user.role}
                      </span>
                    </td>

                    <td className="p-3">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-3 text-center">

                      <button
                        onClick={() => setSelectedUser(user)}
                        className="bg-green-500 text-white px-2 py-1 mr-2"
                      >
                        View
                      </button>

                      <button
                        onClick={() => setEditUser(user)}
                        className="bg-blue-500 text-white px-2 py-1 mr-2"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-500 text-white px-3 py-1"
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center p-4">
                    No Users Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* 📄 PAGINATION */}
      <div className="mt-4 flex gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border ${
              currentPage === i + 1 ? "bg-blue-500 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* 👁 VIEW MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="text-xl font-bold mb-4">User Details</h2>

            <p><b>Name:</b> {selectedUser.name}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Role:</b> {selectedUser.role}</p>

            <button
              onClick={() => setSelectedUser(null)}
              className="mt-4 bg-gray-500 text-white px-3 py-1"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ✏️ EDIT MODAL */}
      {editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>

            <input
              value={editUser.name}
              onChange={(e) =>
                setEditUser({ ...editUser, name: e.target.value })
              }
              className="border w-full mb-2 p-2"
            />

            <input
              value={editUser.email}
              onChange={(e) =>
                setEditUser({ ...editUser, email: e.target.value })
              }
              className="border w-full mb-2 p-2"
            />

            <select
              value={editUser.role}
              onChange={(e) =>
                setEditUser({ ...editUser, role: e.target.value })
              }
              className="border w-full mb-2 p-2"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>

            <button
              onClick={handleUpdate}
              className="bg-blue-500 text-white px-3 py-1"
            >
              Save
            </button>

            <button
              onClick={() => setEditUser(null)}
              className="ml-2 bg-gray-500 text-white px-3 py-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;