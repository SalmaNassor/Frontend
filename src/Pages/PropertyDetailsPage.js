import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const houses = [
  {
    id: 1,
    image: 'https://i.ytimg.com/vi/-aZPmp93eyc/maxresdefault.jpg',
    type: 'Modern Family House',
    location: 'Mbweni, Zanzibar',
    price: 'TZS 180,000,000',
    bedrooms: 4,
    road: 'Located along the main road',
    contact: '+255 712 345 678',
    description: `A modern family house with spacious living room, open kitchen, four comfortable bedrooms,
a beautiful compound and secure parking. Perfect for families who value privacy, comfort and easy
access to schools, shops and beaches. Well-finished with quality tiles, modern bathrooms and a peaceful
surrounding in Mbweni.`,
  },
  {
    id: 2,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZNhCP9smZbJLSOQRITGYq1zTNf2O2PZ6YjlE5cDx3kqB6AAksVgKNyD9hdttsO5WKr0g&usqp=CAU',
    type: 'Luxury Double Storey House',
    location: 'Chukwani, Zanzibar',
    price: 'TZS 250,000,000',
    bedrooms: 5,
    road: 'Close to the tarmac road',
    contact: '+255 714 123 456',
    description: `This elegant double storey house has five large bedrooms, spacious living and dining areas,
a modern kitchen with high-end appliances, stylish bathrooms and a large balcony for relaxing evenings.
Located in Chukwani near the main road and close to schools, airport and shopping. A great family investment.`,
  },
  {
    id: 3,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQTgSILDMLIc4hnmmCIDUWl7kk3NXc6-ftug&s',
    type: 'Classic Bungalow',
    location: 'Mwera, Zanzibar',
    price: 'TZS 95,000,000',
    bedrooms: 3,
    road: '500 meters from the main road',
    contact: '+255 716 765 432',
    description: `This charming bungalow in Mwera has three cozy bedrooms, a practical kitchen, comfortable living
area and green outdoor space. Only 500 meters from the main road. Ideal for small families or first-time
buyers looking for affordable quality living in a peaceful area.`,
  },
  {
    id: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhcep_LAB2GYxDNK0VIyjizxFkFmGz_17sOR6v1TuQRpt4z__gCFu_mKAqoam64xe5YQ&usqp=CAU',
    type: 'Spacious Villa',
    location: 'Fumba, Zanzibar',
    price: 'TZS 350,000,000',
    bedrooms: 6,
    road: 'Easy access to tarmac road',
    contact: '+255 713 987 654',
    description: `A stunning six-bedroom villa with multiple lounges, luxury finishes, private garden and secure
fencing. Located in Fumba near modern developments. Suitable for large families or as a holiday rental.
Great investment with easy road access and good neighborhood.`,
  },
  {
    id: 5,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ7dQXOB1Gw24puQZU-M0-9Uyn_RJdGZj65ygKH_VSVDOJG9y3kiygagFsE_nsupK_t5Y&usqp=CAU',
    type: 'Beachfront Cottage',
    location: 'Nungwi, Zanzibar',
    price: 'TZS 280,000,000',
    bedrooms: 3,
    road: 'Direct beach access',
    contact: '+255 718 234 567',
    description: `A rare beachfront cottage in Nungwi with three bedrooms, open-plan kitchen, direct access
to the white sandy beach and panoramic sea views. Ideal for private holiday use or Airbnb rental.
Perfect place to enjoy island life by the ocean.`,
  },
  {
    id: 6,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUbZx6ZcplpICzmscQGmDufug0f0Kt9C0AofJvaZZWcXYtO08Hwkj3Ulub35kYwlfM7Gw&usqp=CAU',
    type: 'Modern Apartment',
    location: 'Stone Town, Zanzibar',
    price: 'TZS 150,000,000',
    bedrooms: 2,
    road: 'Inside historic Stone Town',
    contact: '+255 719 456 789',
    description: `Located in the heart of Stone Town, this two-bedroom apartment combines classic
Zanzibari charm with modern style. Bright living space, fitted kitchen and great rental potential
for expats or tourists. Walk to cafes, shops and cultural landmarks.`,
  },
];

const plots = [
  {
    id: 7,
    image: 'https://kupatana.com/api/v1/filestorage/image/large/c7c0aefc6875b06312cc28c294559341.jpeg',
    type: 'Residential Plot',
    location: 'Fumba, Zanzibar',
    price: 'TZS 50,000,000',
    size: '800 sqm',
    road: '1 km from the main road',
    contact: '+255 713 234 567',
    description: `800 sqm residential plot in Fumba. Good road access, ideal for building a family house
or investment property. Peaceful area with growing developments.`,
  },
  {
    id: 8,
    image: 'https://real-estate-tanzania.beforward.jp/wp-content/uploads/2024/03/IMG-20240323-WA0041.jpg',
    type: 'Commercial Plot',
    location: 'Mazizini, Zanzibar',
    price: 'TZS 120,000,000',
    size: '1500 sqm',
    road: 'Directly on the roadside',
    contact: '+255 715 654 321',
    description: `1500 sqm commercial plot on the main road in Mazizini. Great for shops, offices or rental
apartments. Prime visibility and easy access.`,
  },
  {
    id: 9,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyB-okoNE_v9Hslg68VS2JwBD9xWuoxpJuI1mvUwq6P8vP2jzO7k5njnxrzmkznGLovMk&usqp=CAU',
    type: 'Prime Residential Plot',
    location: 'Chukwani, Zanzibar',
    price: 'TZS 80,000,000',
    size: '1000 sqm',
    road: 'Near tarmac road',
    contact: '+255 722 543 210',
    description: `1000 sqm prime plot in Chukwani. Suitable for modern villas or rental homes. Near schools,
airport and good neighborhood.`,
  },
  {
    id: 10,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspPMPWxVnSryMOiqyTLt1wvzcAuPUOXwFwA&s',
    type: 'Commercial Land',
    location: 'Mwera, Zanzibar',
    price: 'TZS 70,000,000',
    size: '900 sqm',
    road: 'Along main tarmac',
    contact: '+255 723 654 987',
    description: `900 sqm plot on main road in Mwera. Ideal for shops, offices or warehouse.
Strategic location with tarmac access.`,
  },
  {
    id: 11,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgr3-ZTBc9KG0GCQXTdBCJt5aTYzqK3gmNMvzMrPZmXxKeMIO3O2VzWRaQD6qOy0ES7KiiXAwDRi-obItyqGcwOOQt8Psjwj_mLqH0AIwCDV13GGVm-OSpLgDgSLlPuSZIuKUTUsPjIBEGO/s1600/ACCamera.jpg',
    type: 'Large Residential Plot',
    location: 'Kizimkazi, Zanzibar',
    price: 'TZS 55,000,000',
    size: '1200 sqm',
    road: '500 meters from road',
    contact: '+255 724 765 432',
    description: `1200 sqm large plot in Kizimkazi village. Good for family house or holiday home. Safe,
quiet location with road nearby.`,
  },
  {
    id: 12,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRakSe2zY-3ql1OLdKZU2zldl39fxbINwOJkdNYgwWwYg7q7-AOJISzB_bxNGHn_Jh0J_k&usqp=CAU',
    type: 'Agricultural Plot',
    location: 'Kiboje, Zanzibar',
    price: 'TZS 35,000,000',
    size: '2000 sqm',
    road: '800 meters from the main road',
    contact: '+255 717 876 543',
    description: `2000 sqm agricultural land in Kiboje. Fertile soil, good for small farming or long-term
investment. Easy road access.`,
  },
];

const properties = [...houses, ...plots];

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const propertyId = parseInt(id, 10);
  const property = properties.find((p) => p.id === propertyId);

  if (!property) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto p-6 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Property Not Found</h2>
          <button
            onClick={() => navigate('/')}
            className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Back to Properties
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        >
          ← Back to Properties
        </button>
        <h1 className="text-3xl font-bold mb-6 text-blue-800">{property.type}</h1>
        <img
          src={property.image}
          alt={property.type}
          className="w-full h-96 object-cover rounded-lg shadow-md mb-6"
        />
        <div className="text-gray-700 space-y-2 mb-6">
          <p><strong>Location:</strong> {property.location}</p>
          <p><strong>Price:</strong> {property.price}</p>
          {property.bedrooms && <p><strong>Bedrooms:</strong> {property.bedrooms}</p>}
          {property.size && <p><strong>Size:</strong> {property.size}</p>}
          <p><strong>Road Info:</strong> {property.road}</p>
          <p>
            <strong>Contact:</strong>{' '}
            <a href={`tel:${property.contact}`} className="text-blue-600 underline">{property.contact}</a>
          </p>
        </div>
        <h2 className="text-xl font-semibold mb-2">Detailed Description</h2>
        <p className="text-gray-700 whitespace-pre-line">{property.description}</p>
      </div>
      <Footer />
    </>
  );
}
