import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ManagePurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchPurchases = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8000/api/purchases/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPurchases(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch purchases:', error);
      setErrorMsg('Failed to load purchases.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Purchases</h2>

      {errorMsg && <p className="text-red-600 mb-4">{errorMsg}</p>}

      {loading ? (
        <p className="text-gray-600">Loading purchases...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow border border-gray-200 rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-2 px-4 text-left">Customer</th>
                <th className="py-2 px-4 text-left">Property</th>
                <th className="py-2 px-4 text-left">Amount</th>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="py-2 px-4">{purchase.customer_name}</td>
                  <td className="py-2 px-4">{purchase.property_title}</td>
                  <td className="py-2 px-4">{purchase.amount.toLocaleString()} TZS</td>
                  <td className="py-2 px-4">{purchase.date}</td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        purchase.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {purchase.status}
                    </span>
                  </td>
                </tr>
              ))}

              {purchases.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No purchases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagePurchases;
