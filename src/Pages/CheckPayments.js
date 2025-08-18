import React, { useEffect, useState } from "react";

const CheckPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function ya fetch payments
  const fetchPayments = async () => {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/payments/");
    if (!res.ok) throw new Error("Failed to fetch payments");
    const data = await res.json();

    // Remove filtering to show all payments
    setPayments(data);
  } catch (err) {
    console.error("Error fetching payments:", err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchPayments(); // fetch first time

    // Polling: fetch every 5 seconds
    const interval = setInterval(() => {
      fetchPayments();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="p-6 text-gray-700">Loading payments...</div>;

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">Check Payments</h2>

      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              {[
                "Payment ID",                
                "Customer Name",
                "Property Name",
                "Amount",
                "Method",
                "Date Paid",
                "Status",
              ].map((header) => (
                <th
                  key={header}
                  className="px-6 py-3 text-left text-sm font-semibold tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.length > 0 ? (
              payments.map((payment, index) => (
                <tr
                  key={payment.id}
                  className={index % 2 === 0 ? "bg-gray-50 hover:bg-gray-100" : "bg-gray-100 hover:bg-gray-200"}
                >
                  <td className="px-6 py-3 text-sm text-gray-700">{payment.id}</td>                 
                  <td className="px-6 py-3 text-sm text-gray-900 font-medium">{payment.customer_name}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">{payment.property_title}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">${payment.amount}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">{payment.method || "N/A"}</td>
                  <td className="px-6 py-3 text-sm text-gray-700">
                    {new Date(payment.date_paid).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        payment.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : payment.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-4 text-gray-500">
                  No payment records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckPayments;
