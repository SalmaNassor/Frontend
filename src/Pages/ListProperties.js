// import React, { useState } from 'react';

// const ListProperties = () => {
//   const [formData, setFormData] = useState({
//     title: '',
//     price: '',
//     area: '',
//     rooms: '',
//     description: '',
//     type: '',
//     location: '',
//     roomDetails: '',
//     imageUrl: '',
//     propertyFeatures: [],
//     ownerName: '',
//     ownerPhone: '',
//     ownerEmail: '',
//   });

//   const [featureInput, setFeatureInput] = useState('');

//   const addFeature = () => {
//     if (featureInput.trim() !== '') {
//       setFormData(prev => ({
//         ...prev,
//         propertyFeatures: [...prev.propertyFeatures, featureInput.trim()]
//       }));
//       setFeatureInput('');
//     }
//   };

//   const removeFeature = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       propertyFeatures: prev.propertyFeatures.filter((_, i) => i !== index)
//     }));
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert('Property listed successfully!');
//     setFormData({
//       title: '',
//       price: '',
//       area: '',
//       rooms: '',
//       description: '',
//       type: '',
//       location: '',
//       roomDetails: '',
//       imageUrl: '',
//       propertyFeatures: [],
//       ownerName: '',
//       ownerPhone: '',
//       ownerEmail: '',
//     });
//     setFeatureInput('');
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <h1 className="text-3xl font-semibold mb-2">List Property</h1>
//       <p className="text-gray-600 mb-6">Fill in the details below to list your property for sale</p>

//       <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow max-w-5xl mx-auto">
//         <p className="text-xl font-semibold mb-4">Basic Information</p>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//           <div className="space-y-4">
//             <div>
//               <label className="block mb-1 font-medium">Property Title</label>
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. Modern Family House"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Price (TZS)</label>
//               <input
//                 type="number"
//                 name="price"
//                 value={formData.price}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. 95,000,000"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Area (sqm)</label>
//               <input
//                 type="number"
//                 name="area"
//                 value={formData.area}
//                 onChange={handleChange}
//                 placeholder="e.g. 250"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Rooms</label>
//               <input
//                 type="text"
//                 name="rooms"
//                 value={formData.rooms}
//                 onChange={handleChange}
//                 placeholder="Number or description"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Description</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 required
//                 placeholder="Describe the property"
//                 className="w-full border border-gray-300 rounded px-3 py-2 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>
//           </div>

//           <div className="space-y-4">
//             <div>
//               <label className="block mb-1 font-medium">Property Type</label>
//               <select
//                 name="type"
//                 value={formData.type}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               >
//                 <option value="">Select Type</option>
//                 <option value="House">House</option>
//                 <option value="Apartment">Apartment</option>
//                 <option value="Plot">Plot</option>
//                 <option value="Commercial">Commercial</option>
//               </select>
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Location</label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. Stone Town, Zanzibar"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>

//             <div>
//               <label className="block mb-1 font-medium">Room Details</label>
//               <input
//                 type="text"
//                 name="roomDetails"
//                 value={formData.roomDetails}
//                 onChange={handleChange}
//                 placeholder="Describe rooms e.g. 3 beds, 2 baths"
//                 className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//             </div>
//           </div>
//         </div>

//         <p className="text-xl font-semibold mb-4">Property Images & Features</p>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//           <div>
//             <label className="block mb-1 font-medium">Add Image URL</label>
//             <input
//               type="url"
//               name="imageUrl"
//               value={formData.imageUrl}
//               onChange={handleChange}
//               placeholder="Paste image URL here"
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium">Property Features</label>
//             <div className="flex space-x-2 mb-3">
//               <input
//                 type="text"
//                 placeholder="Add a feature (e.g. Pool, Garage)"
//                 value={featureInput}
//                 onChange={(e) => setFeatureInput(e.target.value)}
//                 className="flex-grow border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//               <button
//                 type="button"
//                 onClick={addFeature}
//                 className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
//               >
//                 Add
//               </button>
//             </div>
//             <ul className="list-disc list-inside space-y-1 text-gray-700">
//               {formData.propertyFeatures.map((feat, idx) => (
//                 <li key={idx} className="flex justify-between items-center">
//                   {feat}
//                   <button
//                     type="button"
//                     onClick={() => removeFeature(idx)}
//                     className="text-red-600 hover:text-red-800 font-bold px-2"
//                     aria-label="Remove feature"
//                   >
//                     ×
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         <p className="text-xl font-semibold mb-4">Owner Information</p>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//           <div>
//             <label className="block mb-1 font-medium">Name</label>
//             <input
//               type="text"
//               name="ownerName"
//               value={formData.ownerName}
//               onChange={handleChange}
//               required
//               placeholder="Owner's full name"
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium">Phone Number</label>
//             <input
//               type="tel"
//               name="ownerPhone"
//               value={formData.ownerPhone}
//               onChange={handleChange}
//               required
//               placeholder="+255 7XX XXX XXX"
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium">Email Address</label>
//             <input
//               type="email"
//               name="ownerEmail"
//               value={formData.ownerEmail}
//               onChange={handleChange}
//               required
//               placeholder="owner@example.com"
//               className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>
//         </div>

//         <div className="flex space-x-4">
//           <button
//             type="submit"
//             className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
//           >
//             List Property
//           </button>
//           <button
//             type="reset"
//             onClick={() => {
//               setFormData({
//                 title: '',
//                 price: '',
//                 area: '',
//                 rooms: '',
//                 description: '',
//                 type: '',
//                 location: '',
//                 roomDetails: '',
//                 imageUrl: '',
//                 propertyFeatures: [],
//                 ownerName: '',
//                 ownerPhone: '',
//                 ownerEmail: '',
//               });
//               setFeatureInput('');
//             }}
//             className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ListProperties;
