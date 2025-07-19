import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUsers,
  FaBuilding,
  FaDollarSign,
  FaChartLine,
  FaSignOutAlt,
} from 'react-icons/fa';

// Sidebar Component
const DashboardSidebar = ({ onNavigate, onLogout }) => (
  <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col">
    <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>
    <nav className="flex flex-col gap-4 flex-grow">
      <button
        onClick={() => onNavigate('/admin/dashboard')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaUsers /> Dashboard
      </button>
      <button
        onClick={() => onNavigate('/admin/view-properties')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaBuilding /> View Properties
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-purchases')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaDollarSign /> Manage Purchases
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-payments')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaChartLine /> Manage Payments
      </button>
      <button
        onClick={() => onNavigate('/admin/transactions')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaChartLine /> Transactions
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-users')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition font-semibold"
      >
        <FaUsers /> Manage Users
      </button>
    </nav>
    <button
      onClick={onLogout}
      className="mt-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-3 rounded font-semibold transition"
    >
      <FaSignOutAlt /> Logout
    </button>
  </aside>
);

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    alert('Logged out. Please login again.');
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <DashboardSidebar onNavigate={handleNavigate} onLogout={handleLogout} />

      <div className="flex-1 p-8">
        {/* Header */}
        <header className="flex items-center justify-end mb-8">
          <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
              alt="Admin Profile"
              className="w-12 h-12 rounded-full"
            />
            <div>
              <div className="font-semibold text-gray-900">Admin</div>
              <div className="text-sm text-gray-500">Administrator</div>
            </div>
          </div>
        </header>

        {/* Stats Section */}
        <main>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                title: 'Total Users',
                value: '1,234',
                growth: '+12% from last month',
                icon: <FaUsers className="text-3xl" />,
                iconBg: 'bg-blue-600',
              },
              {
                title: 'Total Properties',
                value: '20',
                growth: '+8% from last month',
                icon: <FaBuilding className="text-3xl" />,
                iconBg: 'bg-green-600',
              },
              {
                title: 'Total Revenue',
                value: '$24K',
                growth: '+15% from last month',
                icon: <FaDollarSign className="text-3xl" />,
                iconBg: 'bg-purple-600',
              },
              {
                title: 'Active Listings',
                value: '20',
                growth: '+5% from last month',
                icon: <FaChartLine className="text-3xl" />,
                iconBg: 'bg-orange-500',
              },
            ].map(({ title, value, growth, icon, iconBg }, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center bg-white p-6 rounded-lg shadow border border-gray-200"
              >
                <div>
                  <h4 className="text-gray-700 font-semibold">{title}</h4>
                  <h2 className="text-3xl font-bold">{value}</h2>
                  <p className="text-green-600 text-sm mt-1">{growth}</p>
                </div>
                <div
                  className={`${iconBg} text-white rounded-full p-4 flex items-center justify-center`}
                >
                  {icon}
                </div>
              </div>
            ))}
          </section>

          {/* Actions Section */}
          <section className="flex flex-wrap gap-4">
            <button
              onClick={() => handleNavigate('/admin/view-properties')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
            >
              View Properties
            </button>
            <button
              onClick={() => handleNavigate('/admin/manage-purchases')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
            >
              Manage Purchases
            </button>
            <button
              onClick={() => handleNavigate('/admin/manage-payments')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
            >
              Manage Payments
            </button>
            <button
              onClick={() => handleNavigate('/admin/transactions')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
            >
              Transactions
            </button>
            {/* Hii ni button mpya ya Manage Users */}
            <button
              onClick={() => handleNavigate('/admin/manage-users')}
              className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
            >
              Manage Users
            </button>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
