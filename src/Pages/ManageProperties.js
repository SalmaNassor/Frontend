import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageProperties = () => {
  const [properties, setProperties] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    price: '',
    status: 'pending',
    description: '',
    image: '',
    location: { lat: '', lng: '' } // JSON field for location
  });
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/properties/');
      setProperties(response.data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Failed to fetch properties');
      clearMessages();
    }
  };

  const clearMessages = () => {
    setTimeout(() => {
      setMessage('');
      setError('');
    }, 3000);
  };

  const resetForm = () => {
    setFormData({
      type: '',
      title: '',
      price: '',
      status: 'pending',
      description: '',
      image: '',
      location: { lat: '', lng: '' }
    });
    setSelectedId(null);
    setIsEditing(false);
    setFormVisible(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Handle nested location object separately
    if (name === 'lat' || name === 'lng') {
      setFormData({
        ...formData,
        location: {
          ...formData.location,
          [name]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: name === 'price' ? (value === '' ? '' : parseFloat(value)) : value,
      });
    }
  };

  const handleAddClick = () => {
    resetForm();
    setFormVisible(true);
    setIsEditing(false);
  };

  const handleEditClick = (property) => {
    setFormData({
      ...property,
      location: property.location || { lat: '', lng: '' }
    });
    setSelectedId(property.propertyID);
    setIsEditing(true);
    setFormVisible(true);
  };

  const handleAdd = async () => {
    try {
      await axios.post('http://localhost:8000/api/properties/', formData);
      fetchProperties();
      setMessage('Property added successfully');
      resetForm();
    } catch (err) {
      console.error('Error adding property:', err.response?.data || err.message);
      setError('Failed to add property: ' + JSON.stringify(err.response?.data || err.message));
    }
    clearMessages();
  };

  const handleUpdate = async () => {
    try {
      if (!selectedId) return;
      await axios.put(`http://localhost:8000/api/properties/${selectedId}/`, formData);
      fetchProperties();
      setMessage('Property updated successfully');
      resetForm();
    } catch (err) {
      console.error('Error updating property:', err);
      setError('Failed to update property');
    }
    clearMessages();
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/properties/${id}/`);
      fetchProperties();
      if (selectedId === id) resetForm();
      setMessage('Property deleted successfully');
    } catch (err) {
      console.error('Error deleting property:', err);
      setError('Failed to delete property');
    }
    clearMessages();
  };

  const handleApprove = async (id) => {
    try {
      await axios.patch(`http://localhost:8000/api/properties/${id}/`, { status: 'approved' });
      setMessage('Property approved successfully');
      fetchProperties();
    } catch (err) {
      console.error('Error approving property:', err);
      setError('Failed to approve property');
    }
    clearMessages();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Properties</h2>

      {message && <div className="bg-green-100 text-green-800 px-4 py-2 mb-4 rounded">{message}</div>}
      {error && <div className="bg-red-100 text-red-800 px-4 py-2 mb-4 rounded">{error}</div>}

      {!formVisible && (
        <div className="mb-6">
          <button onClick={handleAddClick} className="bg-green-600 text-white px-4 py-2 rounded">
            Add New Property
          </button>
        </div>
      )}

      {formVisible && (
        <div className="border p-4 rounded shadow-md max-w-md mb-6">
          <h3 className="text-xl font-semibold mb-4">{isEditing ? 'Edit Property' : 'Add New Property'}</h3>
          <div className="grid grid-cols-1 gap-4">
            <select name="type" value={formData.type} onChange={handleChange} className="border p-2 rounded" required>
              <option value="">Select Type</option>
              <option value="house">House</option>
              <option value="plot">Plot</option>
            </select>

            <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded" required />

            <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} placeholder="Price" className="border p-2 rounded" required min="0" />

            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded" required />

            <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL" className="border p-2 rounded" required />

            {/* Location inputs */}
            <div className="grid grid-cols-2 gap-2">
              <input name="lat" value={formData.location.lat} onChange={handleChange} placeholder="Latitude" className="border p-2 rounded" />
              <input name="lng" value={formData.location.lng} onChange={handleChange} placeholder="Longitude" className="border p-2 rounded" />
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-4">
            {isEditing ? (
              <button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2 rounded">
                Update
              </button>
            ) : (
              <button
                onClick={handleAdd}
                className="bg-green-600 text-white px-4 py-2 rounded"
                disabled={!formData.type || !formData.title || !formData.price || !formData.description || !formData.image}
              >
                Save
              </button>
            )}
            <button onClick={resetForm} className="bg-gray-400 text-white px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </div>
      )}

      <table className="min-w-full bg-white border mb-6">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 border px-4">Title</th>
            <th className="py-2 border px-4">Type</th>
            <th className="py-2 border px-4">Price</th>
            <th className="py-2 border px-4">Status</th>
            <th className="py-2 border px-4">Location</th>
            <th className="py-2 border px-4">Created At</th>
            <th className="py-2 border px-4">Updated At</th>
            <th className="py-2 border px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.map(property => (
            <tr key={property.propertyID} className="text-center border-t">
              <td className="py-2 border px-4">{property.title}</td>
              <td className="py-2 border px-4">{property.type}</td>
              <td className="py-2 border px-4">{property.price}</td>
              <td className="py-2 border px-4">{property.status}</td>
              <td className="py-2 border px-4">
                {property.location ? `${property.location.lat}, ${property.location.lng}` : 'N/A'}
              </td>
              <td className="py-2 border px-4">{new Date(property.created_at).toLocaleString()}</td>
              <td className="py-2 border px-4">{new Date(property.updated_at).toLocaleString()}</td>
              <td className="py-2 border px-4 flex justify-center space-x-2">
                <button onClick={() => handleEditClick(property)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Update</button>
                <button onClick={() => handleApprove(property.propertyID)} className="bg-purple-500 text-white px-3 py-1 rounded text-sm">Approve</button>
                <button onClick={() => handleDelete(property.propertyID)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageProperties;
