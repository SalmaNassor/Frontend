import React from 'react';
import { useNavigate } from 'react-router-dom';

const users = [
  { id: 1, name: 'Amina Ali', email: 'amina@example.com', role: 'Customer' },
  { id: 2, name: 'Salim Juma', email: 'salim@example.com', role: 'Owner' },
  { id: 3, name: 'Fatma Said', email: 'fatma@example.com', role: 'Customer' },
  { id: 4, name: 'Mohammed Khalfan', email: 'mohammed@example.com', role: 'Owner' },
  { id: 5, name: 'Zainab Omar', email: 'zainab@example.com', role: 'Customer' },
];

const ManageUsers = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate('/admin')}
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition"
      >
        &larr; Back to Dashboard
      </button>

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-2 text-center">Manage Users</h1>
      <p className="text-gray-600 mb-8 text-center">
        Below is the list of all users registered in the system.
      </p>

      {/* Users Table */}
      <div className="overflow-x-auto shadow rounded-lg bg-white">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 border-b text-left">ID</th>
              <th className="py-3 px-4 border-b text-left">Name</th>
              <th className="py-3 px-4 border-b text-left">Email</th>
              <th className="py-3 px-4 border-b text-left">Role</th>
              <th className="py-3 px-4 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 border-b">{user.id}</td>
                <td className="py-3 px-4 border-b">{user.name}</td>
                <td className="py-3 px-4 border-b">{user.email}</td>
                <td className="py-3 px-4 border-b">{user.role}</td>
                <td className="py-3 px-4 border-b space-x-2">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs">
                    Edit
                  </button>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs">
                    Delete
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

export default ManageUsers;
