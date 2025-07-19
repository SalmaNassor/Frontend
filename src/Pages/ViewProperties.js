import React from 'react';
import { useNavigate } from 'react-router-dom';

const houses = [
  {
    id: 1,
    title: 'Luxury Beach House',
    type: 'House',
    location: 'Nungwi, Zanzibar',
    price: '$350,000',
    status: 'Sold',
    description: 'A luxury beach house with ocean view, 5 bedrooms, private pool.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.RsjgCfvnrOZ-TOHi5sO6VQHaHa?pid=ImgDet&w=175&h=175',
  },
  {
    id: 2,
    title: 'Modern Villa',
    type: 'House',
    location: 'Fumba Town, Zanzibar',
    price: '$300,000',
    status: 'Sold',
    description: 'Modern villa with luxury finishes and modern design.',
    image: 'https://static1.s123-cdn-static-a.com/uploads/6587799/800_640216b875f13.jpg',
  },
  {
    id: 3,
    title: 'Family Bungalow',
    type: 'House',
    location: 'Kiwengwa, Zanzibar',
    price: '$180,000',
    status: 'Available',
    description: 'Beautiful family bungalow with 3 bedrooms and garden.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.K-qvjH14R6dGvWFriqpVCQHaGL?pid=ImgDet',
  },
  {
    id: 4,
    title: 'Countryside House',
    type: 'House',
    location: 'Makunduchi, Zanzibar',
    price: '$140,000',
    status: 'Available',
    description: 'Peaceful countryside house surrounded by nature.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.WqJI6ih0u3zz4xduArZU6AHaEn?rs=1&pid=ImgDetMain',
  },
  {
    id: 5,
    title: 'Stone Town House',
    type: 'House',
    location: 'Stone Town, Zanzibar',
    price: '$220,000',
    status: 'Pending',
    description: 'Modern town house located in Stone Town.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.d9Uw7Gu8NREABA9RPAWCeAHaHa?pid=ImgDet',
  },
  {
    id: 6,
    title: 'Village House',
    type: 'House',
    location: 'Jambiani, Zanzibar',
    price: '$120,000',
    status: 'Pending',
    description: 'Simple village house in a friendly community.',
    image: 'https://tse2.mm.bing.net/th/id/OIP._hbcdmsWdYDNAuKJy2V8gQHaFp?pid=ImgDet',
  },
];

const plots = [
  {
    id: 7,
    title: 'Prime Residential Plot',
    type: 'Plot',
    location: 'Chukwani, Zanzibar',
    price: '$80,000',
    status: 'Sold',
    description: '1000 sqm plot near tarmac road.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyB-okoNE_v9Hslg68VS2JwBD9xWuoxpJuI1mvUwq6P8vP2jzO7k5njnxrzmkznGLovMk&usqp=CAU',
  },
  {
    id: 8,
    title: 'Large Residential Plot',
    type: 'Plot',
    location: 'Kizimkazi, Zanzibar',
    price: '$55,000',
    status: 'Sold',
    description: '1200 sqm plot, 500 meters from road.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgr3-ZTBc9KG0GCQXTdBCJt5aTYzqK3gmNMvzMrPZmXxKeMIO3O2VzWRaQD6qOy0ES7KiiXAwDRi-obItyqGcwOOQt8Psjwj_mLqH0AIwCDV13GGVm-OSpLgDgSLlPuSZIuKUTUsPjIBEGO/s1600/ACCamera.jpg',
  },
  {
    id: 9,
    title: 'Residential Plot',
    type: 'Plot',
    location: 'Fumba, Zanzibar',
    price: '$50,000',
    status: 'Available',
    description: '800 sqm plot, 1 km from main road.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRakSe2zY-3ql1OLdKZU2zldl39fxbINwOJkdNYgwWwYg7q7-AOJISzB_bxNGHn_Jh0J_k&usqp=CAU',
  },
  {
    id: 10,
    title: 'Agricultural Plot',
    type: 'Plot',
    location: 'Kiboje, Zanzibar',
    price: '$35,000',
    status: 'Available',
    description: '2000 sqm plot, 800 meters from main road.',
    image: 'https://kupatana.com/api/v1/filestorage/image/large/c7c0aefc6875b06312cc28c294559341.jpeg',
  },
  {
    id: 11,
    title: 'Commercial Plot',
    type: 'Plot',
    location: 'Mazizini, Zanzibar',
    price: '$120,000',
    status: 'Pending',
    description: '1500 sqm plot, on main roadside.',
    image: 'https://real-estate-tanzania.beforward.jp/wp-content/uploads/2024/03/IMG-20240323-WA0041.jpg',
  },
  {
    id: 12,
    title: 'Commercial Land',
    type: 'Plot',
    location: 'Mwera, Zanzibar',
    price: '$70,000',
    status: 'Pending',
    description: '900 sqm plot, along main tarmac.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspPMPWxVnSryMOiqyTLt1wvzcAuPUOXwFwA&s',
  },
];

export default function ViewProperties() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate('/admin')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded mb-8 transition"
      >
        &larr; Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-2 text-center">View Properties</h1>
      <p className="text-gray-600 mb-8 text-center">
        Below is the list of all properties managed in the system.
      </p>

      <h2 className="text-2xl font-semibold mb-4">Houses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {houses.map((property) => (
          <div key={property.id} className="border rounded-lg overflow-hidden shadow hover:shadow-md transition">
            <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold">{property.title}</h2>
              <p className="text-sm text-gray-600 mb-1">Type: {property.type}</p>
              <p className="text-sm text-gray-600 mb-1">Location: {property.location}</p>
              <p className="text-gray-700 mb-1">{property.description}</p>
              <p className="text-blue-600 font-semibold mb-1">Price: {property.price}</p>
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  property.status === 'Available'
                    ? 'bg-green-200 text-green-800'
                    : property.status === 'Pending'
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-red-200 text-red-800'
                }`}
              >
                {property.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-4">Plots</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plots.map((property) => (
          <div key={property.id} className="border rounded-lg overflow-hidden shadow hover:shadow-md transition">
            <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-bold">{property.title}</h2>
              <p className="text-sm text-gray-600 mb-1">Type: {property.type}</p>
              <p className="text-sm text-gray-600 mb-1">Location: {property.location}</p>
              <p className="text-gray-700 mb-1">{property.description}</p>
              <p className="text-blue-600 font-semibold mb-1">Price: {property.price}</p>
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  property.status === 'Available'
                    ? 'bg-green-200 text-green-800'
                    : property.status === 'Pending'
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-red-200 text-red-800'
                }`}
              >
                {property.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
