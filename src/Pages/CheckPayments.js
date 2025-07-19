import React, { useState } from 'react';

const CheckPayments = () => {
  const [paymentData, setPaymentData] = useState({
    ownerName: '',
    email: '',
    phone: '',
    propertyId: '',
    amount: '',
    paymentMethod: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({ ...paymentData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Payment of $${paymentData.amount} submitted for ${paymentData.ownerName}`);
    setPaymentData({
      ownerName: '',
      email: '',
      phone: '',
      propertyId: '',
      amount: '',
      paymentMethod: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-lg shadow-lg max-w-xl w-full p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">Check Payments</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Owner Name</label>
            <input
              type="text"
              name="ownerName"
              value={paymentData.ownerName}
              onChange={handleChange}
              placeholder="Enter full name"
              required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Email Address</label>
              <input
                type="email"
                name="email"
                value={paymentData.email}
                onChange={handleChange}
                placeholder="example@mail.com"
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={paymentData.phone}
                onChange={handleChange}
                placeholder="+255 7XX XXX XXX"
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">Property ID</label>
            <input
              type="text"
              name="propertyId"
              value={paymentData.propertyId}
              onChange={handleChange}
              placeholder="Enter property ID"
              required
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">Amount (USD)</label>
            <input
              type="number"
              name="amount"
              value={paymentData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              required
              min="1"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">Payment Method</label>
            <select
              name="paymentMethod"
              value={paymentData.paymentMethod}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select payment method</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Mobile Money">Mobile Money</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Cash">Cash</option>
            </select>
          </div>

          {paymentData.paymentMethod === 'Credit Card' && (
            <div className="space-y-4">
              <div>
                <label className="block mb-1 font-semibold text-gray-700">Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Expiry Date</label>
                  <input
                    type="month"
                    name="expiryDate"
                    value={paymentData.expiryDate}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={paymentData.cvv}
                    onChange={handleChange}
                    maxLength={4}
                    required
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded transition"
          >
            Confirm Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckPayments;
