import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const InvoiceDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { purchase } = location.state || {};

  if (!purchase) {
    return <div className="p-6 text-center">No Invoice Data Found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-center">Invoice Details</h2>

      <div className="bg-white p-6 rounded shadow mb-4">
        <p><strong>Invoice ID:</strong> {purchase.purchaseID}</p>
        <p><strong>Property Name:</strong> {purchase.property.name}</p>
        <p><strong>Amount Paid:</strong> ${purchase.amount}</p>
        <p><strong>Payment Date:</strong> {purchase.date}</p>
        <p><strong>Payment Status:</strong> {purchase.status}</p>
        <p><strong>Buyer Name:</strong> {purchase.customer.name}</p>
        <p><strong>Buyer Contact:</strong> {purchase.customer.phone || 'N/A'}</p>
      </div>

      <button
        onClick={() => navigate(-1)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
      >
        Back to Purchases
      </button>
    </div>
  );
};

export default InvoiceDetails;
