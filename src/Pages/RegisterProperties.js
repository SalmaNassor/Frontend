import React, { useState } from 'react';
import axios from 'axios';

const RegisterProperties = () => {
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    price: '',
    description: '',
    image: '',
    latitude: '',
    longitude: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Function to get current location
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        }));
      },
      (error) => {
        alert('Unable to retrieve your location. Please allow location access.');
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.latitude || !formData.longitude) {
      alert('Please get your location first.');
      return;
    }

    const dataToSend = {
      type: formData.type,
      title: formData.title,
      price: formData.price,
      status: 'available',
      description: formData.description,
      image: formData.image,
      location: {
        type: 'Point',
        coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)],
      },
    };

    try {
      const response = await axios.post(
        'http://localhost:8000/api/properties/',
        dataToSend,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      alert('Property registered successfully!');
      console.log(response.data);

      setFormData({
        type: '',
        title: '',
        price: '',
        description: '',
        image: '',
        latitude: '',
        longitude: '',
      });
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert('Failed to register property');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
        Register New Property
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block font-medium text-gray-700">Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
          >
            <option value="">--Select Type--</option>
            <option value="house">House</option>
            <option value="plot">Plot</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"
          ></textarea>
        </div>

        <div>
          <label className="block font-medium text-gray-700">Image URL</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            placeholder="https://example.com/image.jpg"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Location display (readonly) */}
        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block font-medium text-gray-700">Latitude</label>
            <input
              type="text"
              name="latitude"
              value={formData.latitude}
              readOnly
              placeholder="Click 'Get Location'"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
            />
          </div>
          <div className="flex-1">
            <label className="block font-medium text-gray-700">Longitude</label>
            <input
              type="text"
              name="longitude"
              value={formData.longitude}
              readOnly
              placeholder="Click 'Get Location'"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={getLocation}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md mb-4"
        >
          Get Current Location
        </button>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RegisterProperties;
