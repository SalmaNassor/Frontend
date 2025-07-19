import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaSearch, FaHandshake, FaLock } from 'react-icons/fa';
import Footer from '../Components/Footer';

const HeroSection = ({ navigate }) => (
  <section className="bg-gradient-to-b from-blue-900 to-blue-500 text-white py-16 px-6 text-center">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        Find Your Perfect{' '}
        <span className="text-orange-500">Dream Property</span>
      </h1>
      <p className="text-base md:text-lg mb-8">
        Discover beautiful homes and prime plots in Zanzibar's most desirable locations. Your dream property awaits on this beautiful island paradise.
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => navigate('/properties')}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition px-6 py-2 rounded-lg font-semibold shadow-lg text-sm md:text-base"
        >
          Browse Properties
        </button>
        <button
          onClick={() => navigate('/login')}
          className="bg-blue-700 bg-opacity-30 hover:bg-opacity-50 transition px-6 py-2 rounded-lg font-semibold shadow-lg text-sm md:text-base"
        >
          Get Started
        </button>
      </div>
    </div>
  </section>
);

const PropertySearch = ({ navigate }) => (
  <section className="bg-white py-16 px-6 text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Start Your Property Search</h2>
      <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 justify-center mb-6">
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
      <button
        onClick={() => navigate('/properties')}
        className="bg-blue-600 flex items-center justify-center gap-2 mx-auto text-white font-semibold px-10 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
      >
        <FaSearch />
        Search Properties
      </button>
    </div>
  </section>
);

const featuredHouses = [
  {
    id: 1,
    title: 'Modern House - Fumba',
    description: 'Modern 3-bedroom house with spacious living area and garden.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPBDCVq8fKIu2s-Pv0LaTH82eidmRZVev1QB3OpmmAT4EENXc2y4q-7u3WMJ4JIBlFWBg&usqp=CAU',
  },
  {
    id: 2,
    title: 'Luxury Home - Mbweni',
    description: 'Luxury 4-bedroom home with large parking space.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyXujBnszkbQINQihiuZSJhmtp-nWDKQo3M4o07k0zW2ikW_PTAWWXr0kYQ1cXsg0PEW0&usqp=CAU',
  },
  {
    id: 3,
    title: 'Beachfront Villa - Paje',
    description: 'Beachfront villa with 5 bedrooms and modern garden.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz06Ip5tisCmsf3o5iZUvUwVGJ0PFmXgid-lGb5OcZBCHhVHjJiGqPTQ21NbSg5m0hgnY&usqp=CAU',
  },
  {
    id: 4,
    title: 'Family House - Chukwani',
    description: 'Family house with 3 bedrooms and private parking.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7ZtEVFiJ2SAeOfxgiRdqDwxjNwsF58_f088i2EmiQMWeoDEOX_a5N35qSZXDQfpK9DxM&usqp=CAU',
  },
  {
    id: 5,
    title: 'Elegant Villa - Fumba',
    description: 'Elegant villa with swimming pool and large garden.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-V6hLjkIVCpQ-Kz3jMv4TM9GgJfjCPxaQYjsaoxZYc--6uJi5O_AdF8ySD_0BgRGB-24&usqp=CAU',
  },
  {
    id: 6,
    title: 'Modern Apartment - Stone Town',
    description: '2-bedroom modern apartment with beautiful balcony.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk4ZCpTpNPJMesC_WqShEV-lUAChykEk-SG-RCOOHkF6JayyWSUQgO8Odhmg7D2gUB4rM&usqp=CAU',
  },
];

const featuredPlots = [
  {
    id: 1,
    title: 'Residential Plot - Mbweni',
    description: 'Perfect plot for private residential development.',
    imageUrl: 'https://kupatana.com/api/v1/filestorage/image/large/408b02bf94033d22c58c6a201d21a8f2.jpg',
  },
  {
    id: 2,
    title: 'Beach Plot - Paje',
    description: 'Plot near the beach, ideal for investment.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk8PE0qEQBCh8PVX6WbhzXiy-qJnvB0B1Z9DaII-pJRh_QOpBFA6VJp7JR_8mytaDbSms&usqp=CAU',
  },
  {
    id: 3,
    title: 'Commercial Plot - Mombasa Road',
    description: 'Great plot for commercial use and business.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYTn6Srf95_aPH4DWWbsP0ACFwFTWZjUTEHR69HOPJKC_3n3WxXUWLBmqnvvuQDiZ6uWw&usqp=CAU',
  },
  {
    id: 4,
    title: 'Prime Plot - Chukwani',
    description: 'Spacious plot in a well-developed neighborhood.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3aRBvjBBlJZ1myIqI8Xo_gWL2j4yOFQS9M7779OC6Z3hdzk8mxWVLN1HUP6JF6hS5QpY&usqp=CAU',
  },
  {
    id: 5,
    title: 'Rural Plot - Kizimkazi',
    description: 'Quiet plot outside the city for peaceful living.',
    imageUrl: 'https://real-estate-tanzania.beforward.jp/wp-content/uploads/2025/05/IMG-20250523-WA0192-3.jpg',
  },
  {
    id: 6,
    title: 'Investment Plot - Kisauni',
    description: 'Ideal plot for residential or investment project.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-V6hLjkIVCpQ-Kz3jMv4TM9GgJfjCPxaQYjsaoxZYc--6uJi5O_AdF8ySD_0BgRGB-24&usqp=CAU',
  },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <HeroSection navigate={navigate} />
      <PropertySearch navigate={navigate} />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Featured Properties</h2>
          <button
            onClick={() => navigate('/properties')}
            className="text-blue-600 hover:underline font-semibold"
          >
            View All Properties
          </button>
        </div>

        {/* Houses and Plots */}
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Houses and Plots</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {featuredHouses.map(({ id, title, description, imageUrl }) => (
            <div key={id} className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold text-lg mb-2">{title}</h4>
                <p className="text-gray-600 text-sm">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {featuredPlots.map(({ id, title, description, imageUrl }) => (
            <div key={id} className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold text-lg mb-2">{title}</h4>
                <p className="text-gray-600 text-sm">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center py-16">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Why Choose Real Estate Market?
          </h2>
          <p className="text-gray-600 mb-12">
            We make Property Buying and Selling simple, secure and transparent.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <FaSearch className="text-blue-600 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Search Properties</h3>
              <p className="text-gray-600 text-sm">
                Easily browse thousands of listings to find your dream home or plot.
              </p>
            </div>

            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <FaHandshake className="text-blue-600 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Connect with Owners</h3>
              <p className="text-gray-600 text-sm">
                Directly connect with property owners or agents — no hidden charges.
              </p>
            </div>

            <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <FaLock className="text-blue-600 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Secure Transaction</h3>
              <p className="text-gray-600 text-sm">
                Enjoy safe and secure payments and verified deals with full transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
