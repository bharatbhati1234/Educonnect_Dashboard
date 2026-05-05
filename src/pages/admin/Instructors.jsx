import { useEffect, useState } from "react";
import {
  getInstructors,
  deleteInstructor,
  createInstructor,
  updateInstructor,
} from "../../services/instructorService";

const Instructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({});
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [editData, setEditData] = useState(null);

  const token = localStorage.getItem("token");

  // FETCH
  const fetchInstructors = async () => {
    try {
      const res = await getInstructors();
      setInstructors(res?.data?.instructors || []);
      console.log("INSTRUCTORS:", res?.data?.instructors);
    } catch (err) {
      console.log(err);
      setInstructors([]);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    try {
      await deleteInstructor(id, token);
      fetchInstructors();
    } catch (err) {
      console.log(err);
    }
  };

  // CREATE
  const handleChange = (e) => {
    if (e.target.name === "profileImage") {
      setForm({ ...form, profileImage: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      await createInstructor(data, token);

      setOpen(false);
      setForm({});
      fetchInstructors();
    } catch (err) {
      console.log(err);
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      const data = new FormData();

      Object.keys(editData).forEach((key) => {
        data.append(key, editData[key]);
      });

      await updateInstructor(editData._id, data, token);

      setEditData(null);
      fetchInstructors();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Instructors</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Instructor
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Image</th>
              <th>Name</th>
              <th>Email</th>
              <th>Expertise</th>
              <th>Title</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {instructors?.map((i) => (
              <tr key={i?._id} className="text-center border-t">

                {/* IMAGE FIXED */}
                <td className="p-2">
                  {i?.profileImage ? (
                    <img
                      src={
                        i.profileImage.startsWith("http")
                          ? i.profileImage
                          : i.profileImage.startsWith("/uploads")
                            ? `http://localhost:5000${i.profileImage}`
                            : `http://localhost:5000/uploads/instructors/${i.profileImage}`
                      }
                      onError={(e) => {
                        e.target.onerror = null; // infinite loop stop
                        e.target.src = "https://via.placeholder.com/40";
                      }}
                      className="w-10 h-10 rounded-full mx-auto object-cover"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{i?.name}</td>
                <td>{i?.email}</td>
                <td>{i?.expertise}</td>
                <td>{i?.title}</td>

                <td>
                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() => setSelectedInstructor(i)}
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                    >
                      View
                    </button>

                    <button
                      onClick={() => setEditData(i)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(i?._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* ADD MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white w-[420px] p-5 rounded">

            <h2 className="text-xl font-bold mb-4">Add Instructor</h2>

            <input name="name" placeholder="Name" onChange={handleChange} className="border w-full p-2 mb-2" />
            <input name="email" placeholder="Email" onChange={handleChange} className="border w-full p-2 mb-2" />
            <input name="expertise" placeholder="Expertise" onChange={handleChange} className="border w-full p-2 mb-2" />
            <input name="phone" placeholder="Phone" onChange={handleChange} className="border w-full p-2 mb-2" />

            <input type="file" name="profileImage" onChange={handleChange} className="mb-3" />

            <div className="flex justify-between">
              <button onClick={() => setOpen(false)} className="border px-3 py-1">Cancel</button>
              <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1">Save</button>
            </div>

          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {selectedInstructor && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white w-[400px] p-5 rounded">

            <h2 className="text-xl font-bold mb-4">Instructor Details</h2>

            {/* IMAGE FIXED */}
            <img
              src={
                selectedInstructor.profileImage.startsWith("http")
                  ? selectedInstructor.profileImage
                  : selectedInstructor.profileImage.startsWith("/uploads")
                    ? `http://localhost:5000${selectedInstructor.profileImage}`
                    : `http://localhost:5000/uploads/instructors/${selectedInstructor.profileImage}`
              }
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/80";
              }}
              className="w-20 h-20 rounded-full object-cover mb-3"
            />

            <p><b>Name:</b> {selectedInstructor.name}</p>
            <p><b>Email:</b> {selectedInstructor.email}</p>
            <p><b>Expertise:</b> {selectedInstructor.expertise}</p>
            <p><b>Title:</b> {selectedInstructor.title}</p>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedInstructor(null)}
                className="bg-gray-600 text-white px-3 py-1 rounded"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editData && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white w-[420px] p-5 rounded">

            <h2 className="text-xl font-bold mb-4">Edit Instructor</h2>

            <input
              value={editData.name || ""}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              className="border w-full p-2 mb-2"
            />

            <input
              value={editData.email || ""}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
              className="border w-full p-2 mb-2"
            />

            <input
              value={editData.expertise || ""}
              onChange={(e) =>
                setEditData({ ...editData, expertise: e.target.value })
              }
              className="border w-full p-2 mb-2"
            />

            <div className="flex justify-between">
              <button onClick={() => setEditData(null)} className="border px-3 py-1">
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-3 py-1"
              >
                Update
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Instructors;