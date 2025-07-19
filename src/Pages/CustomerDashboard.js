import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaListUl,
  FaShoppingCart,
  FaMoneyCheckAlt,
  FaUserCircle,
  FaSignOutAlt
} from 'react-icons/fa';

const CustomerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("You have been logged out.");
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-blue-700">Customer</h2>
        </div>
        <ul className="flex-grow">
          <li
            onClick={() => navigate('/customer/dashboard')}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-50 transition"
          >
            <FaHome className="text-blue-600" /> Home
          </li>
          <li
            onClick={() => navigate('/properties')}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-50 transition"
          >
            <FaListUl className="text-blue-600" /> View Properties
          </li>
          <li
            onClick={() => navigate('/customer/purchases')}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-50 transition"
          >
            <FaShoppingCart className="text-blue-600" /> My Purchases
          </li>
          <li
            onClick={() => navigate('/customer/payments')}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-50 transition"
          >
            <FaMoneyCheckAlt className="text-blue-600" /> Payments
          </li>
          <li
            onClick={() => navigate('/customer/profile')}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer hover:bg-blue-50 transition"
          >
            <FaUserCircle className="text-blue-600" /> Profile
          </li>
          <li
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-4 cursor-pointer text-red-600 hover:bg-red-50 transition"
          >
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-blue-800">Welcome to Customer Dashboard</h1>
          <div className="flex items-center gap-3">
            <FaUserCircle className="text-4xl text-blue-600" />
            <span className="text-lg font-medium">Customer User</span>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-1">Properties Viewed</h3>
            <p className="text-3xl font-bold text-blue-700">15</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-1">Purchases</h3>
            <p className="text-3xl font-bold text-blue-700">3</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 text-center">
            <h3 className="text-lg font-semibold mb-1">Total Payments</h3>
            <p className="text-3xl font-bold text-blue-700">$75,000</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/properties')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition"
            >
              Browse Properties
            </button>
            <button
              onClick={() => navigate('/customer/purchases')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition"
            >
              View Purchases
            </button>
            <button
              onClick={() => navigate('/customer/payments')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition"
            >
              Check Payments
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CustomerDashboard;
