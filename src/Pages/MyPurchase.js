import React, { useState } from 'react';

const purchases = [
  {
    id: 1,
    image: 'https://scontent.fznz1-1.fna.fbcdn.net/v/t39.30808-6/480256417_1154222866491351_1351077876913722990_n.jpg',
    name: 'Nyumba ya Kisasa - Mombasa',
    price: '$45,000',
    date: '2025-07-20',
    status: 'Paid',
    buyer: 'Juma Omary',
    contact: '+255 712 345 678',
  },
  {
    id: 2,
    image: 'https://scontent.fznz1-1.fna.fbcdn.net/v/t1.6435-9/64583285_478695636271914_3365622104987795456_n.jpg',
    name: 'Nyumba ya Ghorofa - Dar',
    price: '$70,000',
    date: '2025-07-18',
    status: 'Paid',
    buyer: 'Asha Suleiman',
    contact: '+255 713 456 789',
  },
  {
    id: 3,
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgkgx_NO4j2NfiUwPdcII5p9w21EISNdCJbIDPAptFFC2xc2HsrjI-ZFhaWmhGTU2PNO8b4EFqqEbKRRcF0InkxoXTfj3u1gh2UW_44S9aNsRQdrZ1cLq68R9yEx2oSrV2oDZnYJ09l9-U/s1600/gorofa+byeupe.jpg',
    name: 'Ghorofa Byeupe - Zanzibar',
    price: '$55,000',
    date: '2025-07-15',
    status: 'Paid',
    buyer: 'Fatma Mohamed',
    contact: '+255 718 555 888',
  },
  {
    id: 4,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5SyrJ0p3i_XnprmzvEb4VhJYePa4g-2mbOCubLQcImtFTXihv8HggoOXbDReboIwkKBs&usqp=CAU',
    name: 'Nyumba ya Kisasa - Mwanza',
    price: '$38,000',
    date: '2025-07-10',
    status: 'Paid',
    buyer: 'Salma Abdallah',
    contact: '+255 716 111 222',
  },
  {
    id: 5,
    image: 'https://habarileo.co.tz/wp-content/uploads/2022/09/2afc685c79d963dd1d77b1feb7af074c-780x470.jpg',
    name: 'Nyumba ya Kisasa - Arusha',
    price: '$50,000',
    date: '2025-07-05',
    status: 'Paid',
    buyer: 'Hassan Musa',
    contact: '+255 719 999 777',
  },
  {
    id: 6,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyB-okoNE_v9Hslg68VS2JwBD9xWuoxpJuI1mvUwq6P8vP2jzO7k5njnxrzmkznGLovMk&usqp=CAU',
    name: 'Ghorofa Mpya - Dodoma',
    price: '$65,000',
    date: '2025-07-01',
    status: 'Paid',
    buyer: 'Rehema Jafari',
    contact: '+255 715 333 444',
  },
];

const ViewPurchasesPage = () => {
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const handleViewInvoice = (purchase) => {
    setSelectedInvoice({
      id: purchase.id,
      propertyName: purchase.name,
      price: purchase.price,
      purchaseDate: purchase.date,
      paymentStatus: purchase.status,
      buyerName: purchase.buyer,
      buyerContact: purchase.contact,
    });
  };

  const handleBack = () => setSelectedInvoice(null);

  if (selectedInvoice) {
    return (
      <div style={styles.container}>
        <h2 style={styles.header}>Invoice Details</h2>

        <div style={styles.card}><p style={styles.label}>Invoice ID:</p><p style={styles.value}>{selectedInvoice.id}</p></div>
        <div style={styles.card}><p style={styles.label}>Property Name:</p><p style={styles.value}>{selectedInvoice.propertyName}</p></div>
        <div style={styles.card}><p style={styles.label}>Amount Paid:</p><p style={{ ...styles.value, ...styles.price }}>{selectedInvoice.price}</p></div>
        <div style={styles.card}><p style={styles.label}>Payment Date:</p><p style={styles.value}>{selectedInvoice.purchaseDate}</p></div>
        <div style={styles.card}><p style={styles.label}>Payment Status:</p><p style={{ ...styles.value, ...(selectedInvoice.paymentStatus === 'Paid' ? styles.paid : styles.pending) }}>{selectedInvoice.paymentStatus}</p></div>
        <div style={styles.card}><p style={styles.label}>Buyer Name:</p><p style={styles.value}>{selectedInvoice.buyerName}</p></div>
        <div style={styles.card}><p style={styles.label}>Buyer Contact:</p><p style={styles.value}>{selectedInvoice.buyerContact}</p></div>

        <button style={styles.backButton} onClick={handleBack}>Back to Purchases</button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-10 text-center text-gray-800">📄 My Purchases</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {purchases.map((purchase) => (
          <div key={purchase.id} className="bg-white rounded-2xl shadow-md overflow-hidden transition hover:shadow-xl">
            <img src={purchase.image} alt={purchase.name} className="h-56 w-full object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">{purchase.name}</h2>
              <p className="text-gray-600 mt-1">💰 Price: <span className="font-medium">{purchase.price}</span></p>
              <p className="text-gray-600">📅 Date: {purchase.date}</p>
              <p className="text-green-600 font-semibold">✅ Status: {purchase.status}</p>
              <div className="mt-4 border-t pt-3">
                <p className="text-sm text-gray-700">👤 Buyer: {purchase.buyer}</p>
                <p className="text-sm text-gray-700">📞 Contact: {purchase.contact}</p>
              </div>

              <button
                onClick={() => handleViewInvoice(purchase)}
                className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
              >
                View Invoice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '700px',
    margin: 'auto',
    padding: '20px',
    backgroundColor: '#f9fafb',
    minHeight: '100vh',
  },
  header: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '25px',
    textAlign: 'center',
    color: '#2a2f4a',
  },
  card: {
    backgroundColor: '#fff',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '15px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  label: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#555',
    marginBottom: '5px',
  },
  value: {
    fontSize: '18px',
    color: '#333',
  },
  price: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  paid: {
    color: '#28a745',
    fontWeight: '700',
  },
  pending: {
    color: '#ffc107',
    fontWeight: '700',
  },
  backButton: {
    marginTop: '30px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default ViewPurchasesPage;
