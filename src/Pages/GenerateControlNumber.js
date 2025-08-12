import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const GenerateControlNumberPage = () => {
  const { propertyId } = useParams(); // property_id kutoka URL
  const [phoneNumber, setPhoneNumber] = useState("");
  const [controlNumber, setControlNumber] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!phoneNumber || phoneNumber.length !== 9 || !/^\d{9}$/.test(phoneNumber)) {
      alert("Tafadhali ingiza nambari ya simu yenye tarakimu 9.");
      return;
    }
    if (!propertyId) {
      alert("Property ID haipatikani. Tafadhali jaribu tena.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/generate-control-number/", {
        phone_number: phoneNumber,
        property_id: propertyId,
      });
      setControlNumber(response.data.control_number);
      setInstructions(response.data.instructions);
    } catch (error) {
      console.error("Error generating control number:", error.response?.data || error.message);
      alert("Imeshindikana kupata control number. Jaribu tena.");
      setControlNumber("");
      setInstructions("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">Generate Control Number</h2>

      <label className="block mb-2 font-semibold">Nambari ya Simu (9 digits)</label>
      <input
        type="text"
        maxLength={9}
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        className="w-full border p-2 rounded mb-4"
        placeholder="Ingiza nambari ya simu"
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`w-full py-2 px-4 text-white rounded ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {loading ? "Inatayarisha..." : "Generate Control Number"}
      </button>

      {controlNumber && (
        <div className="mt-6 p-4 border rounded bg-gray-100">
          <p><strong>Control Number:</strong> {controlNumber}</p>
          <p><strong>Maelekezo:</strong> {instructions}</p>
        </div>
      )}
    </div>
  );
};

export default GenerateControlNumberPage;
