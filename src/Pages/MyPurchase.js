// src/Pages/MyPurchases.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaDollarSign, FaMapMarkerAlt } from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix ya default marker ya Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

const MyPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        setLoading(true);
        const customerId = 4; // Badilisha kwa user aliye logged in
        const response = await axios.get(
          `http://127.0.0.1:8000/api/purchases/?customer=${customerId}`
        );

        // Filter tu properties zenye status "Completed"
        const completedPurchases = response.data.filter(
          (purchase) => purchase.status.toLowerCase() === "completed"
        );

        setPurchases(completedPurchases);
      } catch (err) {
        console.error("Error fetching purchases:", err);
        setError("Failed to fetch purchases. Check backend.");
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading purchases...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (purchases.length === 0)
    return <p className="text-center mt-10">No completed purchases found.</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        My Completed Purchases
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {purchases.map((purchase) => {
          const hasLocation =
            purchase.latitude !== null && purchase.longitude !== null;
          const latitude = purchase.latitude;
          const longitude = purchase.longitude;

          return (
            <div
              key={purchase.purchaseID}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={purchase.property_image || "https://via.placeholder.com/250"}
                alt={purchase.property_title}
                className="w-full h-48 object-cover cursor-pointer"
                onClick={() =>
                  navigate(`/property/${purchase.propertyID || purchase.purchaseID}`)
                }
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">
                  {purchase.property_title}
                </h2>

                <p className="text-lg text-green-600 font-bold mb-2 flex items-center gap-1">
                  <FaDollarSign /> ${purchase.property_price}
                </p>

                {/* Status imeongezwa hapa */}
                <p className="text-sm font-semibold text-blue-600 mb-2">
                  Status: {purchase.status}
                </p>

                <p className="text-sm mb-2 flex items-center gap-1">
              <FaMapMarkerAlt className="text-blue-500" /> Location:
               {hasLocation && latitude !== undefined && longitude !== undefined
             ? ` ${Number(latitude).toFixed(5)}, ${Number(longitude).toFixed(5)}`
            : " N/A"}
              </p>


                {hasLocation && (
                  <div className="mb-3 h-48 rounded overflow-hidden">
                    <MapContainer
                      center={[latitude, longitude]}
                      zoom={13}
                      scrollWheelZoom={false}
                      style={{ height: "100%", width: "100%" }}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={[latitude, longitude]}>
                        <Popup>{purchase.property_title}</Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyPurchases;
