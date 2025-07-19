import React from 'react';

// Mock data
const myPurchases = [
  {
    id: 101,
    property: "Ocean View Villa",
    amount: "$250,000",
    date: "2025-06-25",
    status: "Completed",
    agent: "Agent John",
  },
  {
    id: 102,
    property: "City Condo",
    amount: "$90,000",
    date: "2025-06-20",
    status: "Pending",
    agent: "Agent Mary",
  },
  {
    id: 103,
    property: "Luxury Penthouse",
    amount: "$500,000",
    date: "2025-06-16",
    status: "Completed",
    agent: "Agent Michael",
  },
  {
    id: 104,
    property: "Mountain Plot",
    amount: "$50,000",
    date: "2025-06-19",
    status: "Cancelled",
    agent: "Agent Amina",
  },
];

const MyPurchase = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">My Purchases</h2>
      {myPurchases.length === 0 ? (
        <p className="text-gray-600">You have no purchases yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myPurchases.map((purchase) => (
            <div
              key={purchase.id}
              className="bg-white p-6 rounded shadow border border-gray-200"
            >
              <h3 className="text-xl font-semibold mb-2">{purchase.property}</h3>
              <p><strong>Amount:</strong> {purchase.amount}</p>
              <p><strong>Date:</strong> {purchase.date}</p>
              <p><strong>Agent:</strong> {purchase.agent}</p>
              <p>
                <strong>Status:</strong>{' '}
                <span
                  className={`px-2 py-1 rounded text-white ${
                    purchase.status === 'Completed'
                      ? 'bg-green-600'
                      : purchase.status === 'Pending'
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                >
                  {purchase.status}
                </span>
              </p>
              <div className="mt-4 flex gap-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  View Details
                </button>
                {purchase.status === 'Pending' && (
                  <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                    Cancel Purchase
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPurchase;
