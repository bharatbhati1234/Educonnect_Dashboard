import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
  });

  const [editCategory, setEditCategory] = useState(null);

  // ✅ FIX: VIEW STATE (missing tha)
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  // 🔥 FETCH
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const { data } = await getCategories();
      console.log("API DATA:", data);

      // ✅ IMPORTANT FIX
      setCategories(data.data);

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // CREATE
  const handleCreate = async () => {
    try {
      if (!newCategory.name) return alert("Name required");

      await createCategory(newCategory);

      setNewCategory({ name: "", description: "" });
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      await updateCategory(editCategory._id, {
        name: editCategory.name,
        description: editCategory.description,
      });

      setEditCategory(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      if (!confirm("Delete category?")) return;

      await deleteCategory(id);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  // SEARCH
  const filtered = Array.isArray(categories)
    ? categories.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  // PAGINATION
  const last = currentPage * perPage;
  const first = last - perPage;
  const current = filtered.slice(first, last);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Category Management</h1>

      {/* ADD */}
      <div className="bg-white p-4 shadow rounded mb-4">
        <h2 className="font-semibold mb-2">Add Category</h2>

        <input
          placeholder="Name"
          className="border p-2 mr-2"
          value={newCategory.name}
          onChange={(e) =>
            setNewCategory({ ...newCategory, name: e.target.value })
          }
        />

        <input
          placeholder="Description"
          className="border p-2 mr-2"
          value={newCategory.description}
          onChange={(e) =>
            setNewCategory({
              ...newCategory,
              description: e.target.value,
            })
          }
        />

        <button
          onClick={handleCreate}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search category..."
        className="border p-2 mb-4 w-60"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="bg-white shadow rounded overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Description</th>
                <th className="p-3">Created</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {current.length > 0 ? (
                current.map((cat) => (
                  <tr key={cat._id} className="border-t">
                    <td className="p-3">{cat.name}</td>
                    <td className="p-3">{cat.description}</td>

                    <td className="p-3">
                      {new Date(cat.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-3 text-center">
                      {/* VIEW */}
                      <button
                        onClick={() => setSelectedCategory(cat)}
                        className="bg-green-500 text-white px-2 py-1 mr-2"
                      >
                        View
                      </button>

                      {/* EDIT */}
                      <button
                        onClick={() => setEditCategory(cat)}
                        className="bg-blue-500 text-white px-2 py-1 mr-2"
                      >
                        Edit
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(cat._id)}
                        className="bg-red-500 text-white px-3 py-1"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center p-4">
                    No Categories Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* PAGINATION */}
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

      {/* EDIT MODAL */}
      {editCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="text-xl font-bold mb-4">Edit Category</h2>

            <input
              value={editCategory.name}
              onChange={(e) =>
                setEditCategory({
                  ...editCategory,
                  name: e.target.value,
                })
              }
              className="border w-full mb-2 p-2"
            />

            <input
              value={editCategory.description}
              onChange={(e) =>
                setEditCategory({
                  ...editCategory,
                  description: e.target.value,
                })
              }
              className="border w-full mb-2 p-2"
            />

            <button
              onClick={handleUpdate}
              className="bg-blue-500 text-white px-3 py-1"
            >
              Save
            </button>

            <button
              onClick={() => setEditCategory(null)}
              className="ml-2 bg-gray-500 text-white px-3 py-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="text-xl font-bold mb-4">Category Details</h2>

            <p><b>Name:</b> {selectedCategory.name}</p>
            <p><b>Description:</b> {selectedCategory.description}</p>
            <p>
              <b>Created:</b>{" "}
              {new Date(selectedCategory.createdAt).toLocaleDateString()}
            </p>

            <button
              onClick={() => setSelectedCategory(null)}
              className="mt-4 bg-gray-500 text-white px-3 py-1"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;