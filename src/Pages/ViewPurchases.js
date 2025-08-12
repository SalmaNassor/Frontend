import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ViewPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        // const token = localStorage.getItem('token'); // token ya authentication
        const response = await axios.get('http://localhost:8000/api/purchases/', {
          headers: {
            // Authorization: `Bearer ${token}`,
          },
        });
        setPurchases(response.data);
      } catch (err) {
        console.error('Failed to fetch purchases:', err);
        setError('Failed to load purchases.');
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  if (loading) return <div className="text-center mt-6 text-gray-600">Loading purchases...</div>;
  if (error) return <div className="text-center mt-6 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">View All Purchases</h2>
      {purchases.length === 0 ? (
        <p className="text-center text-gray-500">No purchases found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 border-b text-left">Property</th>
                <th className="py-3 px-4 border-b text-left">Customer</th>
                <th className="py-3 px-4 border-b text-left">Amount</th>
                <th className="py-3 px-4 border-b text-left">Date</th>
                <th className="py-3 px-4 border-b text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{purchase.property_name}</td>
                  <td className="py-2 px-4 border-b">{purchase.customer_name}</td>
                  <td className="py-2 px-4 border-b">${purchase.amount}</td>
                  <td className="py-2 px-4 border-b">{new Date(purchase.date).toLocaleDateString()}</td>
                  <td className="py-2 px-4 border-b">
                    <span className={`px-2 py-1 rounded text-sm ${purchase.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {purchase.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewPurchases;
