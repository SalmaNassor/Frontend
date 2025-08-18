import React, { useEffect, useState } from "react";

const ViewPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://127.0.0.1:8000/api/owner/purchases/", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch purchases");
        let data = await res.json();

        // ✅ Filter only completed purchases
        data = data.filter(p => p.status === "completed");

        setPurchases(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  if (isLoading) return <p>Loading purchases...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (purchases.length === 0) return <p>No completed purchases yet.</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">View Purchases</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Purchase ID</th>
            <th className="border p-2">Property</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Method</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Purchase Date</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((p) => (
            <tr key={p.purchaseID}>
              <td className="border p-2">{p.purchaseID}</td>
              <td className="border p-2">{p.property?.title}</td>
              <td className="border p-2">{p.customer?.name}</td>
              <td className="border p-2">Tzs {Number(p.amount).toLocaleString()}</td>
              <td className="border p-2">{p.method}</td>
              <td className="border p-2">{p.status}</td>
              <td className="border p-2">{p.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewPurchases;
