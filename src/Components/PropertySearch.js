import React from 'react';
import { FaMapMarkerAlt, FaSearch } from 'react-icons/fa';

const PropertySearch = () => {
  return (
    <section className="bg-white py-16 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Start Your Property Search</h2>
        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 justify-center mb-6">

          {/* Location input with icon */}
          <div className="relative w-full md:w-1/3">
            <FaMapMarkerAlt className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Location"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            className="w-full md:w-1/3 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            defaultValue=""
          >
            <option value="" disabled>Property Type</option>
            <option value="house">House</option>
            <option value="plot">Plot</option>
            <option value="apartment">Apartment</option>
          </select>

          <select
            className="w-full md:w-1/3 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            defaultValue=""
          >
            <option value="" disabled>Price Range</option>
            <option value="0-50000">Under $50,000</option>
            <option value="50000-100000">$50,000 - $100,000</option>
            <option value="100000-200000">$100,000 - $200,000</option>
            <option value="200000+">Above $200,000</option>
          </select>
        </div>

        <button className="bg-blue-600 flex items-center justify-center gap-2 mx-auto text-white font-semibold px-10 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition">
          <FaSearch />
          Search Properties
        </button>
      </div>
    </section>
  );
};

export default PropertySearch;
