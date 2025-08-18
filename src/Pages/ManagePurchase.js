// src/Pages/ManagePurchases.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const ManagePurchases = () => {
  const [purchases, setPurchases] = useState([]);

  const fetchPurchases = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/purchases/");
      setPurchases(response.data);
    } catch (error) {
      console.error("Failed to fetch purchases:", error);
    }
  };

  const handleDelete = async (purchaseId) => {
    if (window.confirm("Are you sure you want to delete this purchase?")) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/purchases/${purchaseId}/`);
        setPurchases(purchases.filter((p) => p.id !== purchaseId));
      } catch (error) {
        console.error("Error deleting purchase:", error);
      }
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Manage Purchases</h2>
      {purchases.length === 0 ? (
        <p>No purchases found.</p>
      ) : (
        <table className="min-w-full bg-white shadow-md rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="py-2 px-4">Property</th>
              <th className="py-2 px-4">Type</th>
              <th className="py-2 px-4">Customer</th>
              <th className="py-2 px-4">Price</th>
              <th className="py-2 px-4">Purchase Date</th>
              <th className="py-2 px-4">Payment Method</th>
              <th className="py-2 px-4">Payment Status</th>
              <th className="py-2 px-4">Property Status</th>
              <th className="py-2 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((purchase) => (
              <tr key={purchase.id} className="border-b">
                <td className="py-2 px-4">{purchase.property?.title}</td>
                <td className="py-2 px-4">{purchase.property?.type}</td>
                <td className="py-2 px-4">{purchase.customer?.username}</td>
                <td className="py-2 px-4">${purchase.property?.price}</td>
                <td className="py-2 px-4">
                  {new Date(purchase.date).toLocaleDateString()}
                </td>
                <td className="py-2 px-4">{purchase.payment_method}</td>
                <td className="py-2 px-4">
                  {purchase.payment_status === "paid" ? (
                    <span className="text-green-600 font-semibold">Paid</span>
                  ) : purchase.payment_status === "pending" ? (
                    <span className="text-yellow-600 font-semibold">Pending</span>
                  ) : (
                    <span className="text-red-600 font-semibold">Failed</span>
                  )}
                </td>
                <td className="py-2 px-4">
                  {purchase.status === "completed" ? (
                    <span className="text-green-600 font-semibold">Sold</span>
                  ) : (
                    <span className="text-gray-600 font-semibold">Available</span>
                  )}
                </td>
                <td className="py-2 px-4">
                  {purchase.status !== "completed" && (
                    <button
                      onClick={() => handleDelete(purchase.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManagePurchases;
