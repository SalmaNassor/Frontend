// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import Navbar from '../Components/Navbar';
// import Footer from '../Components/Footer';

// const houses = [
//   {
//     id: 1,
//     image: 'https://tse2.mm.bing.net/th/id/OIP._hbcdmsWdYDNAuKJy2V8gQHaFp?pid=ImgDet',
//     type: 'Modern Family House',
//     location: 'Mbweni, Zanzibar',
//     price: 'TZS 180,000,000',
//     bedrooms: 4,
//     road: 'Located along the main road',
//     contact: '+255 712 345 678',
//   },
//   {
//     id: 2,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZNhCP9smZbJLSOQRITGYq1zTNf2O2PZ6YjlE5cDx3kqB6AAksVgKNyD9hdttsO5WKr0g&usqp=CAU',
//     type: 'Luxury Double Storey House',
//     location: 'Chukwani, Zanzibar',
//     price: 'TZS 250,000,000',
//     bedrooms: 5,
//     road: 'Close to the tarmac road',
//     contact: '+255 714 123 456',
//   },
//   {
//     id: 3,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQTgSILDMLIc4hnmmCIDUWl7kk3NXc6-ftug&s',
//     type: 'Classic Bungalow',
//     location: 'Mwera, Zanzibar',
//     price: 'TZS 95,000,000',
//     bedrooms: 3,
//     road: '500 meters from the main road',
//     contact: '+255 716 765 432',
//   },
//   {
//     id: 4,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRhcep_LAB2GYxDNK0VIyjizxFkFmGz_17sOR6v1TuQRpt4z__gCFu_mKAqoam64xe5YQ&usqp=CAU',
//     type: 'Spacious Villa',
//     location: 'Fumba, Zanzibar',
//     price: 'TZS 350,000,000',
//     bedrooms: 6,
//     road: 'Easy access to tarmac road',
//     contact: '+255 713 987 654',
//   },
//   {
//     id: 5,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ7dQXOB1Gw24puQZU-M0-9Uyn_RJdGZj65ygKH_VSVDOJG9y3kiygagFsE_nsupK_t5Y&usqp=CAU',
//     type: 'Beachfront Cottage',
//     location: 'Nungwi, Zanzibar',
//     price: 'TZS 280,000,000',
//     bedrooms: 3,
//     road: 'Direct beach access',
//     contact: '+255 718 234 567',
//   },
//   {
//     id: 6,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUbZx6ZcplpICzmscQGmDufug0f0Kt9C0AofJvaZZWcXYtO08Hwkj3Ulub35kYwlfM7Gw&usqp=CAU',
//     type: 'Modern Apartment',
//     location: 'Stone Town, Zanzibar',
//     price: 'TZS 150,000,000',
//     bedrooms: 2,
//     road: 'Inside historic Stone Town',
//     contact: '+255 719 456 789',
//   },
// ];

// const plots = [
//   {
//     id: 7,
//     image: 'https://kupatana.com/api/v1/filestorage/image/large/c7c0aefc6875b06312cc28c294559341.jpeg',
//     type: 'Residential Plot',
//     location: 'Fumba, Zanzibar',
//     price: 'TZS 50,000,000',
//     size: '800 sqm',
//     road: '1 km from the main road',
//     contact: '+255 713 234 567',
//   },
//   {
//     id: 8,
//     image: 'https://real-estate-tanzania.beforward.jp/wp-content/uploads/2024/03/IMG-20240323-WA0041.jpg',
//     type: 'Commercial Plot',
//     location: 'Mazizini, Zanzibar',
//     price: 'TZS 120,000,000',
//     size: '1500 sqm',
//     road: 'Directly on the roadside',
//     contact: '+255 715 654 321',
//   },
//   {
//     id: 9,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyB-okoNE_v9Hslg68VS2JwBD9xWuoxpJuI1mvUwq6P8vP2jzO7k5njnxrzmkznGLovMk&usqp=CAU',
//     type: 'Prime Residential Plot',
//     location: 'Chukwani, Zanzibar',
//     price: 'TZS 80,000,000',
//     size: '1000 sqm',
//     road: 'Near tarmac road',
//     contact: '+255 722 543 210',
//   },
//   {
//     id: 10,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspPMPWxVnSryMOiqyTLt1wvzcAuPUOXwFwA&s',
//     type: 'Commercial Land',
//     location: 'Mwera, Zanzibar',
//     price: 'TZS 70,000,000',
//     size: '900 sqm',
//     road: 'Along main tarmac',
//     contact: '+255 723 654 987',
//   },
//   {
//     id: 11,
//     image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgr3-ZTBc9KG0GCQXTdBCJt5aTYzqK3gmNMvzMrPZmXxKeMIO3O2VzWRaQD6qOy0ES7KiiXAwDRi-obItyqGcwOOQt8Psjwj_mLqH0AIwCDV13GGVm-OSpLgDgSLlPuSZIuKUTUsPjIBEGO/s1600/ACCamera.jpg',
//     type: 'Large Residential Plot',
//     location: 'Kizimkazi, Zanzibar',
//     price: 'TZS 55,000,000',
//     size: '1200 sqm',
//     road: '500 meters from road',
//     contact: '+255 724 765 432',
//   },
//   {
//     id: 12,
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRakSe2zY-3ql1OLdKZU2zldl39fxbINwOJkdNYgwWwYg7q7-AOJISzB_bxNGHn_Jh0J_k&usqp=CAU',
//     type: 'Agricultural Plot',
//     location: 'Kiboje, Zanzibar',
//     price: 'TZS 35,000,000',
//     size: '2000 sqm',
//     road: '800 meters from the main road',
//     contact: '+255 717 876 543',
//   },
// ];

// export default function PropertiesPage() {
//   const navigate = useNavigate();

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 py-10">
//         <h1 className="text-3xl md:text-4xl font-extrabold text-center text-blue-800 mb-4">
//           Discover Zanzibar Properties
//         </h1>
//         <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
//           Explore our beautiful houses and prime plots. Click below to view more details and find your dream investment!
//         </p>

//         <h2 className="text-2xl font-bold mb-4 text-gray-800">Houses and Plots</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
//           {houses.map((property) => (
//             <div key={property.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
//               <img src={property.image} alt={property.type} className="w-full h-48 object-cover" />
//               <div className="p-4">
//                 <h3 className="text-lg font-bold mb-2">{property.type}</h3>
//                 <p className="text-gray-700 mb-1"><strong>Location:</strong> {property.location}</p>
//                 <p className="text-gray-700 mb-1"><strong>Price:</strong> {property.price}</p>
//                 <button
//                   onClick={() => navigate(`/property/${property.id}`)}
//                   className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//                 >
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <h2 className="text-2xl font-bold mb-4 text-gray-800">Plots</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {plots.map((property) => (
//             <div key={property.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
//               <img src={property.image} alt={property.type} className="w-full h-48 object-cover" />
//               <div className="p-4">
//                 <h3 className="text-lg font-bold mb-2">{property.type}</h3>
//                 <p className="text-gray-700 mb-1"><strong>Location:</strong> {property.location}</p>
//                 <p className="text-gray-700 mb-1"><strong>Price:</strong> {property.price}</p>
//                 <button
//                   onClick={() => navigate(`/property/${property.id}`)}
//                   className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//                 >
                
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }
