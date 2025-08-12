import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUsers,
  FaBuilding,
  FaDollarSign,
  FaChartLine,
  FaSignOutAlt
} from 'react-icons/fa';
import Navbar from '../Components/Navbar'; // 🔹 Import Navbar

const DashboardSidebar = ({ onNavigate, onLogout }) => (
  <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col">
    <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

    <nav className="flex flex-col gap-4">
      <button
        onClick={() => onNavigate('/admin/dashboard')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaUsers /> Dashboard
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-properties')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaBuilding /> Manage Properties
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-purchases')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition"
      >
        <FaDollarSign /> Manage Purchases
      </button>
      <button
        onClick={() => onNavigate('/admin/manage-users')}
        className="hover:bg-gray-800 px-4 py-3 rounded flex items-center gap-3 transition font-semibold"
      >
        <FaUsers /> Manage Users
      </button>

      <button
        onClick={onLogout}
        className="bg-red-600 hover:bg-red-700 px-4 py-3 rounded flex items-center justify-center gap-2 font-semibold transition mt-4"
      >
        <FaSignOutAlt /> Logout
      </button>
    </nav>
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
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* 🔹 Navbar imewekwa juu */}
      <Navbar />

      <div className="flex flex-1">
        <DashboardSidebar onNavigate={handleNavigate} onLogout={handleLogout} />

        <div className="flex-1 p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Welcome, Admin</h1>
          </header>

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
                }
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

            <section className="flex flex-wrap gap-4">
              <button
                onClick={() => handleNavigate('/admin/manage-properties')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
              >
                Manage Properties
              </button>
              <button
                onClick={() => handleNavigate('/admin/manage-purchases')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition"
              >
                Manage Purchases
              </button>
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
    </div>
  );
};

export default AdminDashboard;
