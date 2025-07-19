import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar';

import HomePage from './Pages/HomePage';
import LoginPage from './Pages/LoginPage';
import RegisterPage from './Pages/RegisterPage';
import ContactUsPage from './Pages/ContactUsPage';
import AboutPage from './Pages/AboutPage';
import AboutDetailsPage from './Pages/AboutDetailsPage';

import PropertiesPage from './Pages/PropertiesPage';
import PropertyDetailsPage from './Pages/PropertyDetailsPage';

import AdminDashboard from './Pages/AdminDashboard';
import CustomerDashboard from './Pages/CustomerDashboard';
import OwnerDashboard from './Pages/OwnerDashboard';

import MyProperties from './Pages/MyProperties';
import AddProperties from './Pages/AddProperties';
import CheckPayments from './Pages/CheckPayments';
import ViewPurchases from './Pages/ViewPurchases';

import ManageUsers from './Pages/ManageUsers';
import RegisterProperties from './Pages/RegisterProperties';
import ViewProperties from './Pages/ViewProperties';
import ManagePurchase from './Pages/ManagePurchase';
import ManagePayment from './Pages/ManagePayment';
import Transaction from './Pages/Transaction';

import MyPurchase from './Pages/MyPurchase';
import Purchase from './Pages/Purchase';

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/details" element={<AboutDetailsPage />} />

          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/property/:id" element={<PropertyDetailsPage />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/manage-users" element={<ManageUsers />} />
          <Route path="/admin/register-properties" element={<RegisterProperties />} />
          <Route path="/admin/view-properties" element={<ViewProperties />} />
          <Route path="/admin/manage-purchases" element={<ManagePurchase />} />
          <Route path="/admin/manage-payments" element={<ManagePayment />} />
          <Route path="/admin/transactions" element={<Transaction />} />

          {/* Owner */}
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/owner/properties" element={<MyProperties />} />
          <Route path="/owner/add-property" element={<AddProperties />} />
          <Route path="/owner/check-payments" element={<CheckPayments />} />
          <Route path="/owner/view-purchases" element={<ViewPurchases />} />

          {/* Customer */}
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/customer/purchases" element={<MyPurchase />} />

          {/* General */}
          <Route path="/purchase" element={<Purchase />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
