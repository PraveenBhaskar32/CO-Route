import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Find Parking in Seconds, Not Hours
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              CO-Route helps you find and book nearby paid parking spaces in busy city areas. 
              Save time, reduce traffic congestion, and save fuel with our intelligent parking solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:bg-primary-50 transition text-lg">
                Get Started Now
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-primary-600 transition text-lg">
                Learn More
              </button>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="w-80 h-80 bg-primary-50 rounded-lg flex items-center justify-center">
              <svg
                className="w-64 h-64 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
