import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

const MakePayments = () => {
  const { propertyId } = useParams();

  const [propertyData, setPropertyData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const [customerId, setCustomerId] = useState(null); // Customer id
  const [paidToId, setPaidToId] = useState(null); // Owner id

  const paymentMethods = [
    { key: "bank", label: "Bank Transfer" },
    { key: "credit_card", label: "Credit Card" }
  ];

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [controlNumberGenerated, setControlNumberGenerated] = useState(false);
  const [controlNumber, setControlNumber] = useState("");
  const [paymentInstructions, setPaymentInstructions] = useState("");

  const [controlNumberInput, setControlNumberInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);

  useEffect(() => {
    if (!propertyId) {
      setErrorMessage("Property ID not found from URL");
      setIsLoading(false);
      return;
    }

    const fetchPropertyDetails = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/properties/${propertyId}/`);
        if (!res.ok) throw new Error("Failed to load property details");
        const data = await res.json();
        setPropertyData(data);

        // Get owner id
        const ownerId = data?.owner?.id || null;
        setPaidToId(ownerId);
      } catch (err) {
        setErrorMessage(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchCustomerId = async () => {
      const storedUserId = localStorage.getItem("userId"); // User.id
      if (!storedUserId) {
        setErrorMessage("User not logged in");
        return;
      }
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/customers/?user=${storedUserId}`);
        const data = await res.json();
        if (data.length === 0) {
          setErrorMessage("No Customer found for this user.");
          return;
        }
        setCustomerId(data[0].id); // Customer.id
      } catch (err) {
        setErrorMessage("Failed to load customer info");
      }
    };

    fetchPropertyDetails();
    fetchCustomerId();
  }, [propertyId]);

  const generateControlNumber = async () => {
    if (!phoneNumber.trim() || !/^\d{9}$/.test(phoneNumber)) {
      setErrorMessage("Phone number must be exactly 9 digits");
      return;
    }
    if (!selectedPaymentMethod) {
      setErrorMessage("Please select a payment method");
      return;
    }
    setErrorMessage(null);
    setIsGenerating(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/generate-control-number/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cm_number: phoneNumber,
          amount: propertyData.price,
          phone_number: phoneNumber,
          payment_method: selectedPaymentMethod,
          property_id: Number(propertyId),
          purpose: `Payment for property buying ${propertyData?.title}`,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to generate control number");
      }
      const data = await res.json();
      setControlNumber(data.control_number);
      setPaymentInstructions(data.instructions);
      setControlNumberGenerated(true);
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const submitPayment = async () => {
    if (
      !amountInput.trim() ||
      !senderName.trim() ||
      !senderPhone.trim() ||
      !controlNumberInput.trim()
    ) {
      setErrorMessage("Please fill in all payment details");
      return;
    }

    if (senderPhone.length !== 9 || !/^\d{9}$/.test(senderPhone)) {
      setErrorMessage("Payer phone number must be exactly 9 digits");
      return;
    }

    const amount = parseFloat(amountInput);
    if (isNaN(amount)) {
      setErrorMessage("Invalid amount entered");
      return;
    }

    if (amount !== Number(propertyData.price)) {
      setErrorMessage(`Amount paid must be exactly Tzs ${Number(propertyData.price).toLocaleString()}`);
      return;
    }

    if (!customerId || !paidToId || !propertyId) {
      setErrorMessage("Missing user, owner or property information.");
      return;
    }

    setErrorMessage(null);
    setIsSubmittingPayment(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/payments/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property: Number(propertyId),
          paidFrom: Number(customerId), // Customer.id
          paidTo: Number(paidToId), // Owner.id
          amount: amount,
          status: "completed",
          control_number: controlNumberInput,
          method: selectedPaymentMethod, // 'bank' or 'credit_card'
          sender_name: senderName,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to submit payment");
      }

      alert("Payment successful! Thank you for your payment.");

      // Reset form
      setControlNumberGenerated(false);
      setControlNumber("");
      setPaymentInstructions("");
      setControlNumberInput("");
      setAmountInput("");
      setSenderName("");
      setSenderPhone("");
      setSelectedPaymentMethod("");
      setPhoneNumber("");
      setErrorMessage(null);
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsSubmittingPayment(false);
    }
  };

  // Leaflet marker setup
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  });

  if (isLoading || !propertyData) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Buy Property</h2>
        <p>Loading...</p>
        {errorMessage && <p className="text-red-600">{errorMessage}</p>}
      </div>
    );
  }

  const latitude = propertyData.coordinates?.latitude || -6.8;
  const longitude = propertyData.coordinates?.longitude || 39.2;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Buy Property</h2>

      <div className="mb-6" style={{ height: "300px" }}>
        <MapContainer center={[latitude, longitude]} zoom={14} style={{ height: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[latitude, longitude]} />
        </MapContainer>
      </div>

      <div className="mb-6 p-4 border rounded bg-gray-50">
        <h3 className="font-bold text-lg">{propertyData.name}</h3>
        <p>Title: {propertyData.title ?? "Not specified"}</p>
        <p className="font-semibold">
          Price: Tzs {Number(propertyData.price).toLocaleString("en-US")}
        </p>
      </div>

      {!controlNumberGenerated ? (
        <>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              maxLength={9}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Enter phone number (9 digits)"
              inputMode="numeric"
              pattern="\d*"
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Payment Method</label>
            <select
              value={selectedPaymentMethod}
              onChange={(e) => setSelectedPaymentMethod(e.target.value)}
              className="w-full border rounded p-2"
            >
              <option value="">Select payment method</option>
              {paymentMethods.map((method) => (
                <option key={method.key} value={method.key}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>

          {errorMessage && <p className="text-red-600 mb-4">{errorMessage}</p>}

          <button
            disabled={isGenerating}
            onClick={generateControlNumber}
            className={`w-full py-2 rounded text-white ${
              isGenerating ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isGenerating ? "Generating..." : "GET CONTROL NUMBER"}
          </button>
        </>
      ) : (
        <>
          <div className="mb-4 p-4 border rounded bg-green-50">
            <p>
              <strong>Control Number:</strong> {controlNumber}
            </p>
            <p>{paymentInstructions}</p>
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Enter Paid Control Number</label>
            <input
              type="text"
              value={controlNumberInput}
              onChange={(e) => setControlNumberInput(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Enter the control number you received"
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Enter Amount Paid</label>
            <input
              type="number"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full border rounded p-2"
              placeholder={`Enter amount (Tzs ${Number(propertyData.price).toLocaleString()})`}
              min={propertyData.price}
              max={propertyData.price}
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Payer Name</label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Your name"
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Payer Phone Number</label>
            <input
              type="text"
              maxLength={9}
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Phone number (9 digits)"
              inputMode="numeric"
              pattern="\d*"
            />
          </div>

          {errorMessage && <p className="text-red-600 mb-4">{errorMessage}</p>}

          <button
            disabled={isSubmittingPayment}
            onClick={submitPayment}
            className={`w-full py-2 rounded text-white ${
              isSubmittingPayment ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmittingPayment ? "Submitting..." : "SUBMIT PAYMENT"}
          </button>
        </>
      )}
    </div>
  );
};

export default MakePayments;
