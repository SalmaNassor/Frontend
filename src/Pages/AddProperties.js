import React, { useState } from 'react';

const AddProperties = () => {
  const [propertyData, setPropertyData] = useState({
    title: '',
    type: '',
    location: '',
    price: '',
    size: '',
    bedrooms: '',
    bathrooms: '',
    description: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setPropertyData({ ...propertyData, image: files[0] });
    } else {
      setPropertyData({ ...propertyData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Property:', propertyData);
    alert('Property added successfully!');
    setPropertyData({
      title: '',
      type: '',
      location: '',
      price: '',
      size: '',
      bedrooms: '',
      bathrooms: '',
      description: '',
      image: null,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Add New Property</h2>
      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block mb-1 font-medium text-gray-700">Property Title</label>
          <input
            type="text"
            name="title"
            value={propertyData.title}
            onChange={handleChange}
            placeholder="e.g. Luxury Villa"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Type</label>
          <select
            name="type"
            value={propertyData.type}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select type</option>
            <option value="House">House</option>
            <option value="Plot">Plot</option>
            <option value="Apartment">Apartment</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Location</label>
          <input
            type="text"
            name="location"
            value={propertyData.location}
            onChange={handleChange}
            placeholder="e.g. Zanzibar City"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Price (USD)</label>
          <input
            type="number"
            name="price"
            value={propertyData.price}
            onChange={handleChange}
            placeholder="e.g. 250000"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Size (sq ft)</label>
          <input
            type="number"
            name="size"
            value={propertyData.size}
            onChange={handleChange}
            placeholder="e.g. 3500"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-6">
          <div className="flex-1">
            <label className="block mb-1 font-medium text-gray-700">Bedrooms</label>
            <input
              type="number"
              name="bedrooms"
              value={propertyData.bedrooms}
              onChange={handleChange}
              placeholder="e.g. 4"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block mb-1 font-medium text-gray-700">Bathrooms</label>
            <input
              type="number"
              name="bathrooms"
              value={propertyData.bathrooms}
              onChange={handleChange}
              placeholder="e.g. 3"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            value={propertyData.description}
            onChange={handleChange}
            placeholder="Write something about the property..."
            rows="4"
            required
            className="w-full border border-gray-300 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Upload Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            required
            className="block w-full text-gray-600"
          />
          {propertyData.image && (
            <p className="mt-2 text-sm text-green-600">{propertyData.image.name} selected</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded hover:bg-blue-700 transition"
        >
          Add Property
        </button>
      </form>
    </div>
  );
};

export default AddProperties;
