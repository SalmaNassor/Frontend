import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Leaflet imports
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

const ViewPurchasesPage = () => {
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/api/purchases/', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setPurchases(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load purchases');
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  const handleViewInvoice = (purchase) => {
    navigate(`/invoice/${purchase.purchaseID}`, { state: { purchase } });
  };

  if (loading) return <p className="text-center mt-10">Loading purchases...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-10 text-center text-gray-800">📄 My Purchases</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {purchases.map((purchase) => {
          const property = purchase.property || {};
          const hasLocation =
            property.location &&
            property.location.coordinates &&
            property.location.coordinates.length === 2;

          // Assuming GeoJSON coordinates: [longitude, latitude]
          const longitude = hasLocation ? property.location.coordinates[0] : null;
          const latitude = hasLocation ? property.location.coordinates[1] : null;

          return (
            <div
              key={purchase.purchaseID}
              className="bg-white rounded-2xl shadow-md overflow-hidden transition hover:shadow-xl"
            >
              <img
                src={property.image || 'https://via.placeholder.com/400x250'}
                alt={property.name || 'Property Image'}
                className="h-56 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{property.name}</h2>
                <p className="text-gray-600 mt-1">
                  💰 Price: <span className="font-medium">${purchase.amount}</span>
                </p>
                <p className="text-gray-600">📅 Date: {purchase.date}</p>
                <p className="text-green-600 font-semibold">✅ Status: {purchase.status}</p>

                <div className="mt-4 border-t pt-3">
                  <p className="text-sm text-gray-700">👤 Buyer: {purchase.customer.name}</p>
                  <p className="text-sm text-gray-700">📞 Contact: {purchase.customer.phone || 'N/A'}</p>
                </div>

                {/* Leaflet Map - show only if coordinates available */}
                {hasLocation && (
                  <div className="mt-4 h-48 rounded overflow-hidden">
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
                        <Popup>{property.name}</Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                )}

                <button
                  onClick={() => handleViewInvoice(purchase)}
                  className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
                >
                  View Invoice
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewPurchasesPage;
