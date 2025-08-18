import React, { useEffect, useState } from "react";
import axios from "axios";

const InvoiceDetails = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const customerId = localStorage.getItem("customerId");
    if (!customerId) return;

    axios
      .get(`http://127.0.0.1:8000/api/purchases/?customer=${customerId}`)
      .then((response) => {
        setInvoices(response.data);
      })
      .catch((error) => {
        console.error("Error fetching invoices:", error);
      });
  }, []);

  return (
    <div>
      <h2>Invoice Details</h2>
      {invoices.length === 0 ? (
        <p>No completed payments yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Property</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id}>
                <td>{invoice.property_title}</td>
                <td>{invoice.customer_name}</td>
                <td>{invoice.amount}</td>
                <td>{new Date(invoice.date).toLocaleDateString()}</td>
                <td>{invoice.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default InvoiceDetails;
