// import React from 'react';

// const purchases = [
//   {
//     id: 'PCH-001',
//     propertyName: 'Luxury Beach House',
//     date: '2025-06-01',
//     amount: 250000,
//     status: 'Completed'
//   },
//   {
//     id: 'PCH-002',
//     propertyName: 'Modern Apartment',
//     date: '2025-05-20',
//     amount: 85000,
//     status: 'Pending'
//   },
//   {
//     id: 'PCH-003',
//     propertyName: 'Spacious Plot',
//     date: '2025-05-05',
//     amount: 60000,
//     status: 'Completed'
//   }
// ];

// const Purchase = () => {
//   return (
//     <div className="max-w-5xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-6 text-center">My Purchases</h1>
//       <div className="overflow-x-auto">
//         <table className="min-w-full bg-white border border-gray-200">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="py-3 px-4 border-b">Purchase ID</th>
//               <th className="py-3 px-4 border-b">Property Name</th>
//               <th className="py-3 px-4 border-b">Date</th>
//               <th className="py-3 px-4 border-b">Amount</th>
//               <th className="py-3 px-4 border-b">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {purchases.map((purchase) => (
//               <tr key={purchase.id} className="hover:bg-gray-50">
//                 <td className="py-3 px-4 border-b">{purchase.id}</td>
//                 <td className="py-3 px-4 border-b">{purchase.propertyName}</td>
//                 <td className="py-3 px-4 border-b">{purchase.date}</td>
//                 <td className="py-3 px-4 border-b">${purchase.amount.toLocaleString()}</td>
//                 <td className="py-3 px-4 border-b">
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs font-medium ${
//                       purchase.status === 'Completed'
//                         ? 'bg-green-200 text-green-800'
//                         : 'bg-yellow-200 text-yellow-800'
//                     }`}
//                   >
//                     {purchase.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Purchase;
