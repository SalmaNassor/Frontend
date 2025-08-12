import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: '',
    address: '',
  });
  const [formVisible, setFormVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/users/');
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = async () => {
    try {
      const res = await axios.post('http://localhost:8000/api/users/', formData);
      setMessage('User added successfully');
      setFormVisible(false);
      fetchUsers();
      resetForm();
    } catch (err) {
      console.error('Error adding user:', err);
      setError('Failed to add user');
    }
    clearMessages();
  };

  const handleUpdateUser = async () => {
    if (!selectedUserId) {
      setError('No user selected for update');
      clearMessages();
      return;
    }

    const updatedData = { ...formData };
    if (!updatedData.password) {
      delete updatedData.password;
    }

    try {
      await axios.put(`http://localhost:8000/api/users/${selectedUserId}/`, updatedData);
      setMessage('User updated successfully');
      setFormVisible(false);
      fetchUsers();
      setSelectedUserId(null);
      setIsEditing(false);
      resetForm();
    } catch (err) {
      console.error('Error updating user:', err);
      setError('Failed to update user');
    }
    clearMessages();
  };

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/users/${id}/`);
      setMessage('User deleted successfully');
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
      setError('Failed to delete user');
    }
    clearMessages();
  };

  const handleEditClick = (user) => {
    setFormData({
      username: user.username || '',
      email: user.email || '',
      password: '',
      role: user.role || '',
      address: user.address || '',
    });
    setSelectedUserId(user.id);
    setIsEditing(true);
    setFormVisible(true);
  };

  const clearMessages = () => {
    setTimeout(() => {
      setMessage('');
      setError('');
    }, 3000);
  };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      role: '',
      address: '',
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>

      {message && <p className="text-green-600">{message}</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="mb-4 flex gap-4">
        <button
          onClick={() => {
            setFormVisible(true);
            setIsEditing(false);
            resetForm();
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Add User
        </button>
      </div>

      {formVisible && (
        <div className="bg-gray-100 p-4 rounded shadow mb-6">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Username"
              className="p-2 border rounded"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              className="p-2 border rounded"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Password"
              className="p-2 border rounded"
            />
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="Role (e.g., customer)"
              className="p-2 border rounded"
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Address"
              className="p-2 border rounded"
            />
          </div>

          <div className="mt-4">
            <button
              onClick={isEditing ? handleUpdateUser : handleAddUser}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              {isEditing ? 'Update User' : 'Create User'}
            </button>
          </div>
        </div>
      )}

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Username</th>
            <th className="p-2">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">Address</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="text-center border-t">
              <td className="p-2">{user.username}</td>
              <td className="p-2">{user.email}</td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.address}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEditClick(user)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDeleteUser(user.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
