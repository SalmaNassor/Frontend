import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope, FaPhone } from 'react-icons/fa';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-400 flex items-center justify-center px-4 py-6">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-4">
        <h2 className="text-2xl font-semibold text-center text-blue-700 mb-4">Create Account</h2>
        <form className="space-y-2">
          <div>
            <label htmlFor="username" className="block text-gray-700 mb-1 font-medium text-sm">Username</label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
              <FaUser className="text-blue-500 mr-2" />
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 mb-1 font-medium text-sm">Email Address</label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
              <FaEnvelope className="text-blue-500 mr-2" />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-gray-700 mb-1 font-medium text-sm">Phone Number</label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
              <FaPhone className="text-blue-500 mr-2" />
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+255 7XX XXX XXX"
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 mb-1 font-medium text-sm">Password</label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
              <FaLock className="text-blue-500 mr-2" />
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-gray-700 mb-1 font-medium text-sm">Confirm Password</label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
              <FaLock className="text-blue-500 mr-2" />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                className="w-full outline-none text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 transition text-white py-2 rounded-full font-semibold text-base"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-700 hover:underline font-semibold">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
