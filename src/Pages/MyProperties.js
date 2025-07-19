import React from 'react';

const properties = [
  {
    id: 1,
    name: 'Luxury Beach House',
    location: 'Nungwi, Zanzibar',
    price: 250000,
    size: '400 sqm',
    type: 'House',
    status: 'Available',
    image: 'https://via.placeholder.com/500x300?text=Beach+House',
    description: 'A luxurious beach house with ocean view, private pool, and modern interior.',
  },
  {
    id: 2,
    name: 'Modern Apartment',
    location: 'Stone Town, Zanzibar',
    price: 85000,
    size: '120 sqm',
    type: 'Apartment',
    status: 'Sold',
    image: 'https://via.placeholder.com/500x300?text=Apartment',
    description: 'A stylish city apartment with 2 bedrooms and a balcony.',
  },
  {
    id: 3,
    name: 'Spacious Plot',
    location: 'Kizimkazi, Zanzibar',
    price: 60000,
    size: '800 sqm',
    type: 'Plot',
    status: 'Available',
    image: 'https://via.placeholder.com/500x300?text=Plot',
    description: 'A large plot ideal for farming or future development.',
  },
];

const MyProperties = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">My Properties</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded shadow border border-gray-200 overflow-hidden"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{property.name}</h2>
              <p><strong>Location:</strong> {property.location}</p>
              <p><strong>Price:</strong> ${property.price.toLocaleString()}</p>
              <p><strong>Size:</strong> {property.size}</p>
              <p><strong>Type:</strong> {property.type}</p>
              <p>
                <strong>Status:</strong>{' '}
                <span
                  className={`inline-block px-2 py-1 rounded text-white ${
                    property.status === 'Available'
                      ? 'bg-green-600'
                      : 'bg-gray-500'
                  }`}
                >
                  {property.status}
                </span>
              </p>
              <p className="mt-2 text-gray-700">{property.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProperties;
