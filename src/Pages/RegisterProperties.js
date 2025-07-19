// import React, { useState } from 'react';

// const RegisterProperties = () => {
//   const [property, setProperty] = useState({
//     title: '',
//     description: '',
//     price: '',
//     type: '',
//     location: '',
//     image: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === 'image') {
//       setProperty({ ...property, image: files[0] });
//     } else {
//       setProperty({ ...property, [name]: value });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Property Registered:', property);
//     alert('Property registered successfully!');
//   };

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-10">
//       <h2 className="text-2xl font-bold mb-6 text-center">Register New Property</h2>
//       <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded-lg">
//         <div>
//           <label className="block text-sm font-medium mb-2">Property Title</label>
//           <input
//             type="text"
//             name="title"
//             placeholder="Enter property title"
//             value={property.title}
//             onChange={handleChange}
//             required
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-2">Description</label>
//           <textarea
//             name="description"
//             placeholder="Enter property description"
//             value={property.description}
//             onChange={handleChange}
//             required
//             rows="4"
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//           ></textarea>
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-2">Price ($)</label>
//           <input
//             type="number"
//             name="price"
//             placeholder="Enter price"
//             value={property.price}
//             onChange={handleChange}
//             required
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-2">Property Type</label>
//           <select
//             name="type"
//             value={property.type}
//             onChange={handleChange}
//             required
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//           >
//             <option value="">-- Select Type --</option>
//             <option value="House">House</option>
//             <option value="Plot">Plot</option>
//             <option value="Apartment">Apartment</option>
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-2">Location</label>
//           <input
//             type="text"
//             name="location"
//             placeholder="Enter location"
//             value={property.location}
//             onChange={handleChange}
//             required
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium mb-2">Upload Image</label>
//           <input
//             type="file"
//             name="image"
//             onChange={handleChange}
//             required
//             className="w-full"
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//         >
//           Register Property
//         </button>
//       </form>
//     </div>
//   );
// };

// export default RegisterProperties;
