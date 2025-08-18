import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaListUl,
  FaShoppingCart,
  FaMoneyCheckAlt,
  FaSignOutAlt
} from 'react-icons/fa';
import Navbar from '../Components/Navbar';  // Hapa tume-import Navbar

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useState(null);

  const menuItems = [
    { label: 'Dashboard', icon: <FaHome />, path: '/customer/dashboard' },
    { label: 'View Properties', icon: <FaListUl />, path: '/customer/view-properties' },
    { label: 'View Purchases', icon: <FaShoppingCart />, path: '/customer/purchases' },
    { label: 'Make Payments', icon: <FaMoneyCheckAlt />, path: '/customer/make-payments' },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 text-gray-900">
      
      {/* Navbar iko hapa juu */}
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-72 bg-white shadow-lg flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-3xl font-extrabold text-blue-700">Customer</h2>
          </div>
          <nav className="flex-grow mt-6">
            <ul>
              {menuItems.map(({ label, icon, path }, idx) => {
                const isActive = location.pathname === path;
                return (
                  <li
                    key={idx}
                    onClick={() => navigate(path)}
                    className={`flex items-center gap-4 px-8 py-4 text-lg font-medium cursor-pointer rounded-lg mb-2
                      transition-colors
                      ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'}`}
                  >
                    <span className={`${isActive ? 'text-white' : 'text-blue-600'}`}>{icon}</span> {label}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition shadow-md"
            >
              <FaSignOutAlt className="inline mr-2" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-grow p-10">
          <header className="mb-12">
            <h1 className="text-4xl font-extrabold text-blue-800 tracking-wide">
              Welcome{user ? `, ${user.name}` : ' Customer'}
            </h1>
          </header>

          {/* Stats Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-16">
            {[
              { title: 'Properties Viewed', value: 15 },
              { title: 'Purchases', value: 3 },
              { title: 'Total Payments', value: '$75,000' },
            ].map(({ title, value }, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg p-10 flex flex-col items-center justify-center
                  transform hover:scale-105 transition-transform duration-300 cursor-default"
              >
                <h3 className="text-xl font-semibold text-gray-700 mb-6">{title}</h3>
                <p className="text-6xl font-extrabold text-blue-700">{value}</p>
              </div>
            ))}
          </section>

          {/* Quick Actions */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Quick Actions</h2>
            <div className="flex flex-wrap gap-8">
              <button
                onClick={() => navigate('/customer/view-properties')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-5 px-10 rounded-xl shadow-lg transition duration-300"
              >
                Browse Properties
              </button>
              <button
                onClick={() => navigate('/customer/purchases')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-5 px-10 rounded-xl shadow-lg transition duration-300"
              >
                View Purchases
              </button>
              <button
                onClick={() => navigate('/customer/make-payments/${id}')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-5 px-10 rounded-xl shadow-lg transition duration-300"
              >
                Make Payments
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;
