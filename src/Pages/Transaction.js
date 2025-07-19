import React from 'react';
import { useNavigate } from 'react-router-dom';

const transactions = [
  {
    id: 1,
    property: "Ocean View Villa",
    customer: "Amina Ali",
    amount: "$250,000",
    date: "2025-06-25",
    status: "Completed"
  },
  {
    id: 2,
    property: "Town Plot 45",
    customer: "Salim Juma",
    amount: "$35,000",
    date: "2025-06-24",
    status: "Not Completed"
  },
  {
    id: 3,
    property: "Luxury Apartment",
    customer: "Fatma Said",
    amount: "$120,000",
    date: "2025-06-22",
    status: "Completed"
  },
  {
    id: 4,
    property: "Beach Front House",
    customer: "Mohammed Khalfan",
    amount: "$300,000",
    date: "2025-06-21",
    status: "Not Completed"
  },
  {
    id: 5,
    property: "City Condo",
    customer: "Zainab Omar",
    amount: "$90,000",
    date: "2025-06-20",
    status: "Completed"
  },
  {
    id: 6,
    property: "Mountain Plot",
    customer: "Hassan Salum",
    amount: "$50,000",
    date: "2025-06-19",
    status: "Not Completed"
  },
  {
    id: 7,
    property: "Farm Land",
    customer: "Asha Suleiman",
    amount: "$15,000",
    date: "2025-06-18",
    status: "Completed"
  },
  {
    id: 8,
    property: "Urban Studio",
    customer: "Khalid Nassor",
    amount: "$60,000",
    date: "2025-06-17",
    status: "Not Completed"
  },
  {
    id: 9,
    property: "Luxury Penthouse",
    customer: "Mariyam Abdalla",
    amount: "$500,000",
    date: "2025-06-16",
    status: "Completed"
  },
  {
    id: 10,
    property: "Garden Villa",
    customer: "Ramadhan Juma",
    amount: "$220,000",
    date: "2025-06-15",
    status: "Not Completed"
  }
];

const Transaction = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate('/admin')}
        className="mb-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition"
      >
        &larr; Back to Dashboard
      </button>

      <h2 className="text-2xl font-bold mb-6 text-center">All Transactions</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-4 border-b">PROPERTY</th>
              <th className="py-3 px-4 border-b">CUSTOMER</th>
              <th className="py-3 px-4 border-b">AMOUNT</th>
              <th className="py-3 px-4 border-b">DATE</th>
              <th className="py-3 px-4 border-b">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 border-b">{tx.property}</td>
                <td className="py-3 px-4 border-b">{tx.customer}</td>
                <td className="py-3 px-4 border-b">{tx.amount}</td>
                <td className="py-3 px-4 border-b">{tx.date}</td>
                <td className="py-3 px-4 border-b">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      tx.status === "Completed"
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transaction;
