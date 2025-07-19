import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-blue-900 to-blue-500 text-white py-16 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Find Your Perfect{' '}
          <span className="text-orange-500">Dream Property</span>
        </h1>
        <p className="text-base md:text-lg mb-8">
          Discover beautiful homes and prime plots in Zanzibar's most desirable locations. Your dream property awaits on this beautiful island paradise.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 transition px-6 py-2 rounded-lg font-semibold shadow-lg text-sm md:text-base">
            Browse Properties
          </button>
          <button className="bg-blue-700 bg-opacity-30 hover:bg-opacity-50 transition px-6 py-2 rounded-lg font-semibold shadow-lg text-sm md:text-base">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
