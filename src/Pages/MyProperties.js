import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { FaDollarSign, FaTag, FaInfoCircle, FaMapMarkerAlt } from 'react-icons/fa';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png',
  iconUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
});

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/properties/');
        setProperties(response.data);
      } catch (err) {
        console.error('Error fetching properties:', err);
        setError('Failed to load properties.');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // Badge helpers
  const getStatusBadgeClass = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'available': return 'bg-green-600 text-white';
      case 'sold': return 'bg-red-600 text-white';
      case 'pending': return 'bg-yellow-500 text-black';
      default: return 'bg-gray-400 text-white';
    }
  };

  const getTypeBadgeClass = (type) => {
    switch ((type || '').toLowerCase()) {
      case 'house': return 'bg-purple-600 text-white';
      case 'plot': return 'bg-indigo-600 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2 text-gray-800">My Properties</h1>
        <p className="text-lg text-gray-600">
          Explore your listed properties and plots. Manage and view details of your assets in one place.
        </p>
      </div>

      {loading && <p className="text-center text-gray-600">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => {
          const hasLocation = property.location && property.location.coordinates && property.location.coordinates.length === 2;
          const longitude = hasLocation ? property.location.coordinates[0] : null;
          const latitude = hasLocation ? property.location.coordinates[1] : null;

          return (
            <div
              key={property.propertyID}
              className="bg-white rounded shadow border border-gray-200 overflow-hidden"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{property.title}</h2>

                <p className="flex items-center gap-2 mb-1">
                  <FaDollarSign className="text-green-600" /> 
                  <strong>Price:</strong> ${parseFloat(property.price).toLocaleString()}
                </p>

                <p className="flex items-center gap-2 mb-1">
                  <FaTag className="text-blue-600" />
                  <strong>Type:</strong>{' '}
                  <span className={`px-2 py-1 rounded ${getTypeBadgeClass(property.type)}`}>
                    {property.type}
                  </span>
                </p>

                <p className="flex items-center gap-2 mb-3">
                  <FaInfoCircle className="text-yellow-600" />
                  <strong>Status:</strong>{' '}
                  <span className={`px-2 py-1 rounded ${getStatusBadgeClass(property.status)}`}>
                    {property.status}
                  </span>
                </p>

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

                <p className="text-gray-700">{property.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyProperties;
