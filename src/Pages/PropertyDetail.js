import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaHome, FaTag, FaDollarSign, FaMapMarkerAlt } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentNotice, setShowPaymentNotice] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/properties/${id}/`);
        setProperty(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching property:', error);
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBuyNow = () => {
    setShowPaymentNotice(true);
  };

  const handleMakePayment = () => {
  navigate(`/customer/make-payments/${id}`);
};

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'available': return 'bg-green-200 text-green-800';
      case 'sold': return 'bg-red-200 text-red-800';
      case 'pending': return 'bg-yellow-200 text-yellow-800';
      case 'approved': return 'bg-blue-200 text-blue-800';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  const getTypeBadgeClass = (type) => {
    switch (type.toLowerCase()) {
      case 'house': return 'bg-purple-200 text-purple-800';
      case 'plot': return 'bg-indigo-200 text-indigo-800';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-gray-600">Loading property details...</div>;
  }

  if (!property) {
    return <div className="text-center mt-10 text-red-500">Property not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6 relative">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-80 object-cover rounded-md mb-6"
      />
      <h2 className="text-3xl font-bold text-gray-800 mb-2">{property.title}</h2>
      <div className="flex flex-wrap gap-4 text-sm mb-4">
        <span className={`flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${getTypeBadgeClass(property.type)}`}>
          <FaHome /> Type: {property.type}
        </span>
        <span className={`flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${getStatusBadgeClass(property.status)}`}>
          <FaTag /> Status: {property.status}
        </span>
        <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
          <FaDollarSign /> ${property.price}
        </span>
      </div>
      <p className="text-gray-700 leading-relaxed">{property.description}</p>
      <p className="text-sm text-gray-400 mt-6">
        Created at: {new Date(property.created_at).toLocaleString()}
      </p>

      {/* Map section */}
      {property.location && property.location.coordinates && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FaMapMarkerAlt className="text-red-500" /> Property Location
          </h3>
          <MapContainer
            center={[
              property.location.coordinates[1],
              property.location.coordinates[0],
            ]}
            zoom={15}
            style={{ height: '400px', width: '100%', marginTop: '1rem' }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker
              position={[
                property.location.coordinates[1],
                property.location.coordinates[0],
              ]}
            >
              <Popup>{property.title}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}

      {/* Buy Now Button */}
      <div className="mt-8">
        <button
          onClick={handleBuyNow}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition"
        >
          Buy Now
        </button>
      </div>

      {/* Payment Notice Modal */}
      {showPaymentNotice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold text-red-600 mb-4">Payment Notice</h2>
            <p className="text-gray-700 mb-6">
              You are allowed to make payment within <strong>3 days</strong>. If you don’t complete the payment,
              the property may be sold to another customer.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowPaymentNotice(false)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleMakePayment}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
              >
                Make Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetail;
