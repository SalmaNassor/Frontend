import React from 'react';
import { useNavigate } from 'react-router-dom';

const purchases = [
  { id: 1, customer: 'Amina Ali', property: 'Ocean View Villa', amount: '$250,000', date: '2025-06-25', status: 'Completed' },
  { id: 2, customer: 'Salim Juma', property: 'Town Plot 45', amount: '$35,000', date: '2025-06-24', status: 'Pending' },
  { id: 3, customer: 'Fatma Said', property: 'Luxury Apartment', amount: '$120,000', date: '2025-06-22', status: 'Completed' },
  { id: 4, customer: 'Mohammed Khalfan', property: 'Beach Front House', amount: '$300,000', date: '2025-06-21', status: 'Pending' },
  { id: 5, customer: 'Zainab Omar', property: 'City Condo', amount: '$90,000', date: '2025-06-20', status: 'Completed' },
  { id: 6, customer: 'Hassan Salum', property: 'Mountain Plot', amount: '$50,000', date: '2025-06-19', status: 'Pending' },
  { id: 7, customer: 'Asha Suleiman', property: 'Farm Land', amount: '$15,000', date: '2025-06-18', status: 'Completed' },
  { id: 8, customer: 'Khalid Nassor', property: 'Urban Studio', amount: '$60,000', date: '2025-06-17', status: 'Pending' },
  { id: 9, customer: 'Mariyam Abdalla', property: 'Luxury Penthouse', amount: '$500,000', date: '2025-06-16', status: 'Completed' },
  { id: 10, customer: 'Ramadhan Juma', property: 'Garden Villa', amount: '$220,000', date: '2025-06-15', status: 'Pending' },
];

const ManagePurchase = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      {/* Back Button */}
      <button
        onClick={() => navigate('/admin')}
        className="mb-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition"
      >
        &larr; Back to Dashboard
      </button>

      <h2 className="text-3xl font-semibold mb-6">Manage Purchases</h2>

      <div className="overflow-x-auto shadow-md rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {['ID', 'Customer', 'Property', 'Amount', 'Date', 'Status', 'Actions'].map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {purchases.map((purchase) => (
              <tr key={purchase.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{purchase.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{purchase.customer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{purchase.property}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{purchase.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{purchase.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      purchase.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {purchase.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">View</button>
                  <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Mark Completed</button>
                  <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagePurchase;
