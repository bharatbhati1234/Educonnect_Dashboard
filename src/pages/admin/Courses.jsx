import { useEffect, useState } from "react";
import {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
} from "../../services/courseService";
import { getCategories } from "../../services/categoryService";
import { getInstructors } from "../../services/instructorService";

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [categories, setCategories] = useState([]);
    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(false);

    const [newCourse, setNewCourse] = useState({
        title: "",
        description: "",
        price: "",
        level: "",
        duration: "",
        language: "",
        category: "",
        instructor: "",
        thumbnail: null,
    });

    const [editCourse, setEditCourse] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);

    // FETCH
    const fetchCourses = async () => {
        const { data } = await getCourses();
        setCourses(data.courses || []);
    };

    const fetchCategories = async () => {
        const { data } = await getCategories();
        setCategories(data.categories || data.data || []);
    };

    const fetchInstructors = async () => {
        const { data } = await getInstructors();
        setInstructors(data.instructors || []);
    };

    useEffect(() => {
        fetchCourses();
        fetchCategories();
        fetchInstructors();
    }, []);

    // CREATE
    const handleCreate = async () => {
        if (!newCourse.category) return alert("Select category");

        try {
            setLoading(true);

            const formData = new FormData();

            Object.keys(newCourse).forEach((key) => {
                if (newCourse[key]) {
                    formData.append(key, newCourse[key]);
                }
            });

            await createCourse(formData);

            setNewCourse({
                title: "",
                description: "",
                price: "",
                level: "",
                duration: "",
                language: "",
                category: "",
                instructor: "",
                thumbnail: null,
            });

            fetchCourses();
        } catch {
            alert("Create error");
        } finally {
            setLoading(false);
        }
    };

    // UPDATE
    const handleUpdate = async () => {
        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("title", editCourse.title);
            formData.append("description", editCourse.description);
            formData.append("price", editCourse.price);
            formData.append("level", editCourse.level);
            formData.append("duration", editCourse.duration);
            formData.append("language", editCourse.language);

            formData.append(
                "category",
                editCourse.category?._id || editCourse.category
            );

            formData.append(
                "instructor",
                editCourse.instructor?._id || editCourse.instructor
            );

            if (editCourse.thumbnailFile) {
                formData.append("thumbnail", editCourse.thumbnailFile);
            }

            await updateCourse(editCourse._id, formData);

            setEditCourse(null);
            fetchCourses();
        } catch {
            alert("Update failed");
        } finally {
            setLoading(false);
        }
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!confirm("Delete course?")) return;
        await deleteCourse(id);
        fetchCourses();
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Courses Management</h1>

            {/* CREATE */}
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="font-semibold mb-4">Add Course</h2>

                <div className="grid grid-cols-2 gap-4">

                    <input placeholder="Title" className="border p-2 rounded"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    />

                    <input placeholder="Price" className="border p-2 rounded"
                        value={newCourse.price}
                        onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })}
                    />

                    <input placeholder="Duration" className="border p-2 rounded"
                        value={newCourse.duration}
                        onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                    />

                    <input placeholder="Language" className="border p-2 rounded"
                        value={newCourse.language}
                        onChange={(e) => setNewCourse({ ...newCourse, language: e.target.value })}
                    />

                    <select className="border p-2 rounded"
                        value={newCourse.level}
                        onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                    >
                        <option value="">Select Level</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                    </select>

                    <select className="border p-2 rounded"
                        value={newCourse.category}
                        onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                    >
                        <option value="">Select Category</option>
                        {categories.map(c => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>

                    <select className="border p-2 rounded"
                        value={newCourse.instructor}
                        onChange={(e) => setNewCourse({ ...newCourse, instructor: e.target.value })}
                    >
                        <option value="">Select Instructor</option>
                        {instructors.map(i => (
                            <option key={i._id} value={i._id}>{i.name}</option>
                        ))}
                    </select>

                    <input type="file"
                        onChange={(e) => setNewCourse({ ...newCourse, thumbnail: e.target.files[0] })}
                    />
                </div>

                <textarea className="border p-2 rounded w-full mt-4"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                />

                <button
                    onClick={handleCreate}
                    className="mt-4 bg-blue-500 text-white px-6 py-2 rounded"
                >
                    {loading ? "Adding..." : "Add Course"}
                </button>
            </div>

            {/* TABLE */}
            <div className="bg-white shadow rounded">
                <table className="w-full text-center">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-3">Image</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Level</th>
                            <th>Category</th>
                            <th>Instructor</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {courses.map(c => (
                            <tr key={c._id} className="border-t">
                                <td className="p-2">
                                    {c.thumbnail && (
                                        <img
                                            src={`http://localhost:5000${c.thumbnail}`}
                                            className="w-16 h-10 object-cover mx-auto"
                                        />
                                    )}
                                </td>

                                <td>{c.title}</td>
                                <td>₹{c.price}</td>
                                <td>{c.level}</td>
                                <td>{c.category?.name}</td>
                                <td>{c.instructor?.name}</td>

                                <td className="space-x-2">
                                    <button onClick={() => setSelectedCourse(c)}
                                        className="bg-green-500 text-white px-2 py-1 rounded">
                                        View
                                    </button>

                                    <button onClick={() => setEditCourse(c)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded">
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(c._id)}
                                        className="bg-red-500 text-white px-2 py-1 rounded">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* VIEW MODAL */}
            {selectedCourse && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
                    <div className="bg-white p-6 rounded w-[400px]">

                        <h2 className="text-xl font-bold mb-3">{selectedCourse.title}</h2>

                        {selectedCourse.thumbnail && (
                            <img
                                src={`http://localhost:5000${selectedCourse.thumbnail}`}
                                className="w-full h-40 object-cover mb-3 rounded"
                            />
                        )}

                        <p>{selectedCourse.description}</p>
                        <p>₹{selectedCourse.price}</p>
                        <p>{selectedCourse.level}</p>
                        <p>{selectedCourse.duration}</p>
                        <p>{selectedCourse.language}</p>
                        <p>{selectedCourse.category?.name}</p>
                        <p>{selectedCourse.instructor?.name}</p>

                        <button
                            onClick={() => setSelectedCourse(null)}
                            className="mt-3 bg-gray-500 text-white px-3 py-1 rounded"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* EDIT MODAL */}
            {editCourse && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
                    <div className="bg-white p-6 rounded w-[400px]">

                        <h2 className="font-bold mb-3">Edit Course</h2>

                        <input
                            value={editCourse.title}
                            onChange={(e) => setEditCourse({ ...editCourse, title: e.target.value })}
                            className="border w-full p-2 mb-2"
                            placeholder="Title"
                        />

                        <textarea
                            value={editCourse.description}
                            onChange={(e) => setEditCourse({ ...editCourse, description: e.target.value })}
                            className="border w-full p-2 mb-2"
                            placeholder="Description"
                        />

                        <input
                            value={editCourse.price}
                            onChange={(e) => setEditCourse({ ...editCourse, price: e.target.value })}
                            className="border w-full p-2 mb-2"
                            placeholder="Price"
                        />

                        <input
                            value={editCourse.duration}
                            onChange={(e) => setEditCourse({ ...editCourse, duration: e.target.value })}
                            className="border w-full p-2 mb-2"
                            placeholder="Duration"
                        />

                        <input
                            value={editCourse.language}
                            onChange={(e) => setEditCourse({ ...editCourse, language: e.target.value })}
                            className="border w-full p-2 mb-2"
                            placeholder="Language"
                        />

                        <select
                            value={editCourse.level}
                            onChange={(e) => setEditCourse({ ...editCourse, level: e.target.value })}
                            className="border w-full p-2 mb-2"
                        >
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                        </select>

                        {/* CATEGORY */}
                        <select
                            value={editCourse.category?._id || editCourse.category}
                            onChange={(e) => setEditCourse({ ...editCourse, category: e.target.value })}
                            className="border w-full p-2 mb-2"
                        >
                            {categories.map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>

                        {/* INSTRUCTOR */}
                        <select
                            value={editCourse.instructor?._id || editCourse.instructor}
                            onChange={(e) => setEditCourse({ ...editCourse, instructor: e.target.value })}
                            className="border w-full p-2 mb-2"
                        >
                            {instructors.map(i => (
                                <option key={i._id} value={i._id}>{i.name}</option>
                            ))}
                        </select>

                        {/* IMAGE PREVIEW */}
                        {editCourse.thumbnail && (
                            <img
                                src={`http://localhost:5000${editCourse.thumbnail}`}
                                className="w-full h-32 object-cover mb-2"
                            />
                        )}

                        {/* FILE INPUT */}
                        <input
                            type="file"
                            onChange={(e) =>
                                setEditCourse({
                                    ...editCourse,
                                    thumbnailFile: e.target.files[0]
                                })
                            }
                            className="mb-2"
                        />

                        <div className="flex justify-end gap-2 mt-2">
                            <button
                                onClick={() => setEditCourse(null)}
                                className="bg-gray-400 px-3 py-1 text-white rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleUpdate}
                                className="bg-green-500 px-3 py-1 text-white rounded"
                            >
                                Save
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default Courses;