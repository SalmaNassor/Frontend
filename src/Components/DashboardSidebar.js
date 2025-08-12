import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUsers,
  FaHome,
  FaPlusCircle,
  FaDollarSign,
  FaShoppingCart,
  FaFileInvoiceDollar,
  FaSignOutAlt,
} from 'react-icons/fa';

const DashboardSidebar = ({ userRole, onLogout }) => {
  const location = useLocation();

  const menus = {
    admin: [
      { name: 'Dashboard', path: '/admin', icon: <FaTachometerAlt /> },
      { name: 'Manage Users', path: '/admin/manage-users', icon: <FaUsers /> },
      { name: 'Register Properties', path: '/admin/register-properties', icon: <FaPlusCircle /> },
      { name: 'Manage Properties', path: '/admin/manage-properties', icon: <FaHome /> },
      { name: 'Manage Purchases', path: '/admin/manage-purchases', icon: <FaShoppingCart /> },
      { name: 'Manage Payments', path: '/admin/manage-payments', icon: <FaFileInvoiceDollar /> },
      // { name: 'Transactions', path: '/admin/transactions', icon: <FaDollarSign /> },
    ],
    owner: [
      { name: 'Dashboard', path: '/owner', icon: <FaTachometerAlt /> },
      { name: 'My Properties', path: '/owner/properties', icon: <FaHome /> },
      { name: 'Add Property', path: '/owner/add-property', icon: <FaPlusCircle /> },
      { name: 'My Purchases', path: '/owner/purchases', icon: <FaShoppingCart /> },
      { name: 'Payments Received', path: '/owner/payments', icon: <FaDollarSign /> },
    ],
    customer: [
      { name: 'Dashboard', path: '/customer', icon: <FaTachometerAlt /> },
      { name: 'Available Properties', path: '/customer/properties', icon: <FaHome /> },
      { name: 'My Purchases', path: '/customer/purchases', icon: <FaShoppingCart /> },
      { name: 'My Payments', path: '/customer/payments', icon: <FaFileInvoiceDollar /> },
    ],
  };

  const menuItems = menus[userRole] || [];

  return (
    <aside className="bg-gray-800 text-gray-200 w-64 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold text-yellow-400">RealEstate</h2>
      </div>

      <ul className="flex-1 p-4 space-y-2">
        {menuItems.map(({ name, path, icon }) => (
          <li key={path}>
            <Link
              to={path}
              className={`flex items-center px-4 py-2 rounded transition ${
                location.pathname === path
                  ? 'bg-yellow-400 text-gray-900 font-semibold'
                  : 'hover:bg-gray-700'
              }`}
            >
              <span className="mr-3 text-lg">{icon}</span>
              <span>{name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
