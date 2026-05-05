import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { enrollCourse } from "../services/enrollmentService";
import API from "../services/api";

import { createOrder, verifyPayment } from "../services/paymentService";

const handleBuyCourse = async () => {
    try {
        const res = await createOrder(course._id);

        const { order } = res.data;

        const options = {
            key: "rzp_test_xxxxx", // 🔥 apna key daal
            amount: order.amount,
            currency: "INR",
            name: "EduConnect",
            description: course.title,
            order_id: order.id,

            handler: async function (response) {
                // ✅ VERIFY PAYMENT
                await verifyPayment({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    courseId: course._id
                });

                alert("✅ Payment Success & Enrolled");
            },

            modal: {
                ondismiss: function () {
                    alert("❌ Payment Cancelled");
                }
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();

    } catch (err) {
        console.log(err);
    }
};

const CourseDetails = () => {
    const { id } = useParams(); // ✅ Hook component के अंदर

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchCourse = async () => {
        try {
            const res = await API.get(`/course/${id}`);
            setCourse(res.data.course);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchCourse();
    }, []);

    const handleEnroll = async () => {
        try {
            setLoading(true);
            await enrollCourse(id);
            alert("Enrolled Successfully");
        } catch (err) {
            console.log(err);
            alert(err?.response?.data?.message || "Error");
        } finally {
            setLoading(false);
        }
    };

    if (!course) return <p>Loading...</p>;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <p>{course.description}</p>

            <button
                onClick={handleEnroll}
                className="bg-green-600 text-white px-4 py-2 mt-4"
            >
                Enroll Now
            </button>

            <button
                onClick={handleBuyCourse}
                className="bg-green-600 text-white px-4 py-2 rounded"
            >
                Buy Course
            </button>
        </div>
    );
};

export default CourseDetails;