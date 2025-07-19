import React from 'react';

const purchases = [
  {
    id: 1,
    property: 'Ocean View Villa',
    buyer: 'Amina Ali',
    amount: '$250,000',
    date: '2025-06-25',
    status: 'Completed',
  },
  {
    id: 2,
    property: 'City Condo',
    buyer: 'Salim Juma',
    amount: '$90,000',
    date: '2025-06-20',
    status: 'Pending',
  },
  {
    id: 3,
    property: 'Luxury Penthouse',
    buyer: 'Fatma Said',
    amount: '$500,000',
    date: '2025-06-16',
    status: 'Completed',
  },
  {
    id: 4,
    property: 'Mountain Plot',
    buyer: 'Mohammed Khalfan',
    amount: '$50,000',
    date: '2025-06-19',
    status: 'Cancelled',
  },
];

const ViewPurchases = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">View Purchases</h1>

      {purchases.length === 0 ? (
        <p className="text-center text-gray-600">You have no purchases yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow p-6">
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="border border-gray-300 px-4 py-2">Property</th>
                <th className="border border-gray-300 px-4 py-2">Buyer</th>
                <th className="border border-gray-300 px-4 py-2">Amount</th>
                <th className="border border-gray-300 px-4 py-2">Date</th>
                <th className="border border-gray-300 px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => (
                <tr
                  key={purchase.id}
                  className="hover:bg-gray-100 cursor-pointer transition-colors"
                >
                  <td className="border border-gray-300 px-4 py-2">{purchase.property}</td>
                  <td className="border border-gray-300 px-4 py-2">{purchase.buyer}</td>
                  <td className="border border-gray-300 px-4 py-2">{purchase.amount}</td>
                  <td className="border border-gray-300 px-4 py-2">{purchase.date}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        purchase.status === 'Completed'
                          ? 'bg-green-200 text-green-800'
                          : purchase.status === 'Pending'
                          ? 'bg-yellow-200 text-yellow-800'
                          : 'bg-red-200 text-red-800'
                      }`}
                    >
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
