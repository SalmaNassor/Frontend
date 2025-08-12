import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useParams } from 'react-router-dom';

// import Navbar from "./Components/Navbar";

// import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
// import ContactUsPage from "./Pages/ContactUsPage";
// import AboutPage from "./Pages/AboutPage";
import PropertiesPage from "./Pages/PropertiesPage";

import OwnerDashboard from "./Pages/OwnerDashboard";
import MyProperties from "./Pages/MyProperties";
import CheckPayments from "./Pages/CheckPayments";
import ViewPurchases from "./Pages/ViewPurchases"; 
import ViewPurchasesPage from "./Pages/ViewPurchasesPage"; 
import RegisterProperties from "./Pages/RegisterProperties";

import AdminDashboard from "./Pages/AdminDashboard";
import ManageUsers from "./Pages/ManageUsers";
import ManagePurchase from "./Pages/ManagePurchase";
import ManageProperties from "./Pages/ManageProperties";



import CustomerDashboard from "./Pages/CustomerDashboard";
import MyPurchase from "./Pages/MyPurchase";
import InvoiceDetails from "./Pages/InvoiceDetails";
import ViewProperties from "./Pages/ViewProperties";
import PropertyDetail from "./Pages/PropertyDetail";
import MakePayments from "./Pages/MakePayments";
import GenerateControlNumber from "./Pages/GenerateControlNumber";

function App() {
  const location = useLocation();
  // const showNavbar = [
  //   "/", 
  //   // "/login", 
  //   // "/register", 
  //   "/contact", 
  //   "/about", 
  //   "/properties" 
  // ].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {/* {<Navbar />} */}

      <main className="flex-grow pt-16">
        <Routes>

          <Route path="/properties" element={<PropertiesPage />} />
          // <Route path="/property/:id" element={<PropertyDetail />} />

          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/manage-users" element={<ManageUsers />} />
          <Route path="/admin/manage-purchases" element={<ManagePurchase />} />
          <Route path="/admin/manage-properties" element={<ManageProperties />} />

          
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/owner/properties" element={<MyProperties />} />
          <Route path="/owner/check-payments" element={<CheckPayments />} />
          <Route path="/owner/view-purchases" element={<ViewPurchases />} />
          <Route path="/register-properties" element={<RegisterProperties />} />

          
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/generate-control-number/:propertyId" element={<GenerateControlNumber />} />

          <Route path="/customer/purchases" element={<MyPurchase />} />
          <Route path="/customer/make-payments/:propertyId" element={<MakePayments />} />
          <Route path="/customer/view-properties" element={<ViewProperties />} />
          <Route path="/customer/view-purchases" element={<ViewPurchasesPage />} />
          <Route path="/invoice" element={<InvoiceDetails />} />



        </Routes>
      </main>
    </div>
  );
}

const MakePaymentsWrapper = () => {
  const { propertyId } = useParams();
  return <MakePayments propertyId={propertyId} />;
};

export default App;
