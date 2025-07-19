import React from 'react';
import { useNavigate } from 'react-router-dom';

const payments = [
  {
    id: 1,
    customer: 'Amina Ali',
    property: 'Ocean View Villa',
    amount: '$250,000',
    method: 'Bank Transfer',
    receipt: 'RCPT-001',
    date: '2025-06-25',
    status: 'Paid',
  },
  {
    id: 2,
    customer: 'Salim Juma',
    property: 'Town Plot 45',
    amount: '$35,000',
    method: 'Mobile Money',
    receipt: 'RCPT-002',
    date: '2025-06-24',
    status: 'Pending',
  },
  {
    id: 3,
    customer: 'Fatma Said',
    property: 'Luxury Apartment',
    amount: '$120,000',
    method: 'Cash',
    receipt: 'RCPT-003',
    date: '2025-06-23',
    status: 'Paid',
  },
  {
    id: 4,
    customer: 'Mohammed Khalfan',
    property: 'Beach Front House',
    amount: '$300,000',
    method: 'Bank Transfer',
    receipt: 'RCPT-004',
    date: '2025-06-22',
    status: 'Failed',
  },
];

const ManagePayment = () => {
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

      <h2 className="text-3xl font-semibold mb-6">Manage Payments</h2>

      <div className="overflow-x-auto shadow rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {[
                'ID',
                'Customer',
                'Property',
                'Amount',
                'Method',
                'Receipt #',
                'Date',
                'Status',
                'Actions',
              ].map((header) => (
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
            {payments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.customer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.property}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.method}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.receipt}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      payment.status === 'Paid'
                        ? 'bg-green-100 text-green-800'
                        : payment.status === 'Pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {payment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs">
                    View Receipt
                  </button>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs">
                    Confirm
                  </button>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs">
                    Refund
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagePayment;
