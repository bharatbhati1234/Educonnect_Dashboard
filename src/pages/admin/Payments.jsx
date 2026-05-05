import { useEffect, useState } from "react";
import axios from "axios";

const Payments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/payments"
      );

      console.log("PAYMENTS API:", res.data);

      setPayments(res.data.payments || []);
    } catch (error) {
      console.log(error);
      setPayments([]);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Payments</h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">User</th>
              <th className="p-2 border">Course</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Date</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(payments) &&
              payments.map((pay) => (
                <tr key={pay._id} className="text-center">
                  <td className="border p-2">{pay.user?.name}</td>
                  <td className="border p-2">{pay.course?.title}</td>
                  <td className="border p-2">₹{pay.amount}</td>
                  <td className="border p-2">{pay.status}</td>
                  <td className="border p-2">
                    {new Date(pay.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;