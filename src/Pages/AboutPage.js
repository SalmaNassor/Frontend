import React from 'react';

const AboutPage = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center bg-gradient-to-r from-blue-800 to-blue-500 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Empowering Your <span className="text-orange-300">Property Journey</span>
          </h1>
          <p className="text-lg md:text-xl mb-10">
            Our digital real estate platform connects property owners with buyers in a secure,
            modern, and user-friendly way. We simplify buying, selling, and managing properties for everyone.
          </p>
          <a
            href="#core"
            className="inline-block bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow hover:bg-red-700 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Core Functionality Section */}
      <section id="core" className="max-w-6xl mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-blue-800">
          Our Core Functions
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-700">Our Mission</h3>
            <p className="text-gray-700">
              To provide a reliable online platform for listing, finding, and managing properties,
              ensuring seamless transactions between owners and buyers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-700">Our Vision</h3>
            <p className="text-gray-700">
              To become the leading trusted real estate marketplace, offering innovative solutions
              that meet the evolving needs of our users.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-700">Core Values</h3>
            <p className="text-gray-700">
              Transparency, security, and user satisfaction are at our core. We simplify property
              transactions to create a fair marketplace for all.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
