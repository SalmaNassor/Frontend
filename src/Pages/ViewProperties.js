import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import { FaHome, FaTag, FaInfoCircle, FaDollarSign, FaMapMarkerAlt } from 'react-icons/fa';

// Import Leaflet components
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet's default icon issue in React (otherwise markers won't show)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
  iconUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
});

const ViewProperties = () => {
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/properties/');
        setProperties(response.data);
      } catch (error) {
        console.error('Error fetching properties:', error);
      }
    };
    fetchProperties();
  }, []);

  const handleImageClick = (property) => {
    setSelectedProperty(property);
  };

  const goToDetails = () => {
    navigate(`/property/${selectedProperty.propertyID}`);
    setSelectedProperty(null);
  };

  // Badge color helpers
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Available Properties</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => {
          const hasLocation = property.location && property.location.coordinates && property.location.coordinates.length === 2;
          const longitude = hasLocation ? property.location.coordinates[0] : null;
          const latitude = hasLocation ? property.location.coordinates[1] : null;

          return (
            <div
              key={property.propertyID}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover cursor-pointer"
                onClick={() => handleImageClick(property)}
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{property.title}</h2>
                
                <p className="text-sm mb-1 flex items-center gap-2">
                  <FaHome className="text-blue-500" />
                  Type: 
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${getTypeBadgeClass(property.type)}`}
                  >
                    {property.type}
                  </span>
                </p>

                <p className="text-sm mb-1 flex items-center gap-2">
                  <FaTag className="text-green-500" />
                  Status: 
                  <span
                    className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(property.status)}`}
                  >
                    {property.status}
                  </span>
                </p>

                <p className="text-lg text-green-600 font-bold mb-3 flex items-center gap-1">
                  <FaDollarSign /> ${property.price}
                </p>

                {/* Show small map if location available */}
                {hasLocation && (
                  <div className="mb-3 h-48 rounded overflow-hidden">
                    <MapContainer
                      center={[latitude, longitude]}
                      zoom={13}
                      scrollWheelZoom={false}
                      style={{ height: '100%', width: '100%' }}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={[latitude, longitude]}>
                        <Popup>{property.title}</Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                )}

                <button
                  onClick={() => navigate(`/property/${property.propertyID}`)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition flex items-center justify-center gap-2"
                >
                  <FaInfoCircle /> View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold text-red-600 mb-4">Payment Notice</h2>
            <p className="text-gray-700 mb-6">
              You are allowed to make payment within <strong>3 days</strong>. If you don’t complete the payment,
              the property may be sold to another customer.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setSelectedProperty(null)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded"
              >
                Cancel
              </button>
              <button
                onClick={goToDetails}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
              >
                Continue to Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProperties;
