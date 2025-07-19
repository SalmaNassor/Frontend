// src/Pages/ContactUsPage.js
import React from 'react';

const ContactUsPage = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Contact Information */}
        <div>
          <h1 className="text-4xl font-bold mb-4 text-blue-900">Contact Us</h1>
          <p className="text-gray-700 mb-4">
            Welcome to the Zanzibar Citizen Service Registration Agency (ZCSRA). 
            We are committed to providing reliable registration services for citizens, 
            properties, land, and houses across Zanzibar.
          </p>
          <p className="text-gray-700 mb-4">
            Reach out to us for any inquiries, assistance, or detailed information. 
            Our team is ready to help you step by step to ensure you receive the 
            service and support you need.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-blue-800">Phone Numbers:</h2>
              <p className="text-gray-700">+255 24 223 4567</p>
              <p className="text-gray-700">+255 777 123 456</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blue-800">Email:</h2>
              <p className="text-gray-700">info@zcsra.go.tz</p>
              <p className="text-gray-700">support@zcsra.go.tz</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blue-800">Office Location:</h2>
              <p className="text-gray-700">Head Office: Mnazi Mmoja, Zanzibar</p>
              <p className="text-gray-700">P.O. Box 1234, Zanzibar, Tanzania</p>
            </div>
          </div>
        </div>

        {/* Image and Caption BELOW */}
        <div className="w-full">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://www.zcsra.go.tz/ofisi-za-wilaya/ofisizawilaya.png"
              alt="ZCSRA District Office"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Our District Offices</h3>
            <p className="text-gray-700 text-sm">
              Visit any of our district offices for registration and other essential services 
              closer to your community.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactUsPage;
