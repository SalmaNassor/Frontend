import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Real Estate Market</h3>
          <p className="text-sm text-gray-200">
            Discover, buy and sell properties with ease. We connect you to trusted owners and ensure secure transactions in Zanzibar.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:underline hover:text-orange-400">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline hover:text-orange-400">About Us</Link>
            </li>
            <li>
              <Link to="/properties" className="hover:underline hover:text-orange-400">Properties</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline hover:text-orange-400">Contact</Link>
            </li>
            <li>
              <Link to="/login" className="hover:underline hover:text-orange-400">Get Started</Link>
            </li>
          </ul>
        </div>

        {/* Property Types */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Property Types</h3>
          <ul className="space-y-2 text-sm">
            <li>Houses</li>
            <li>Plots</li>
            <li>Stone Town</li>
            <li>Nungwi</li>
            <li>Paje</li>
            <li>Matemwe</li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-orange-400" />
              Zanzibar, Tanzania
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="text-orange-400" />
              +255 712 345 678
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-orange-400" />
              info@realestatemarket.co.tz
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blue-700 mt-8 pt-4 text-center text-sm text-gray-300">
        &copy; {new Date().getFullYear()} Real Estate Market. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
