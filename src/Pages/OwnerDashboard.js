import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaCheckCircle,
  FaListUl,
  FaMoneyBillWave,
  FaShoppingCart,
  FaSignOutAlt
} from 'react-icons/fa';
import Navbar from '../Components/Navbar';  // Hapa tume-import Navbar

const OwnerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Logged out. Please login again.");
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      
      {/* Navbar juu */}
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md flex flex-col">
          <h2 className="text-2xl font-bold p-6 border-b">Owner Panel</h2>
          <ul className="flex-1 p-4 space-y-4">
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              onClick={() => navigate('/owner/dashboard')}
            >
              <FaHome /> Dashboard
            </li>
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              onClick={() => navigate('/register-properties')}
            >
              <FaCheckCircle /> Register Properties
            </li>
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              onClick={() => navigate('/owner/properties')}
            >
              <FaListUl /> My Properties
            </li>
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              onClick={() => navigate('/owner/view-purchases')}
            >
              <FaShoppingCart /> View Purchases
            </li>
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
              onClick={() => navigate('/owner/check-payments')}
            >
              <FaMoneyBillWave /> Payments
            </li>
            <li
              className="flex items-center gap-2 cursor-pointer hover:text-red-600"
              onClick={handleLogout}
            >
              <FaSignOutAlt /> Logout
            </li>
          </ul>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-8">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Welcome, Owner</h1>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-lg font-semibold mb-2">Properties</h3>
              <p className="text-2xl font-bold text-blue-600">12</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-lg font-semibold mb-2">Purchases</h3>
              <p className="text-2xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-lg font-semibold mb-2">Sales</h3>
              <p className="text-2xl font-bold text-yellow-600">7</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <h3 className="text-lg font-semibold mb-2">Payments</h3>
              <p className="text-2xl font-bold text-purple-600">$15,000</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/register-properties')}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Register Properties
              </button>
              <button
                onClick={() => navigate('/owner/properties')}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                My Properties
              </button>
              <button
                onClick={() => navigate('/owner/view-purchases')}
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
              >
                View Purchases
              </button>
              <button
                onClick={() => navigate('/owner/check-payments')}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                Check Payments
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default OwnerDashboard;
