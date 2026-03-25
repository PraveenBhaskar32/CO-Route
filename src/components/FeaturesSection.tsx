import React from 'react';

const featuresData = [
  {
    icon: '🔍',
    title: 'Smart Search',
    description: 'Find parking spots instantly with advanced search and filtering options tailored to your needs.',
  },
  {
    icon: '⏱️',
    title: 'Real-Time Updates',
    description: 'Get real-time information on parking availability, prices, and location details.',
  },
  {
    icon: '💳',
    title: 'Easy Booking',
    description: 'Book your parking spot in seconds with a secure and seamless booking experience.',
  },
  {
    icon: '💰',
    title: 'Save Money',
    description: 'Compare prices and find affordable parking options to reduce your transportation costs.',
  },
  {
    icon: '🛣️',
    title: 'Reduce Traffic',
    description: 'Less time searching for parking means less traffic congestion in busy city areas.',
  },
  {
    icon: '⛽',
    title: 'Save Fuel',
    description: 'By finding parking quickly, you save fuel and reduce your carbon footprint.',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose CO-Route?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the benefits of our intelligent parking finder that makes your life easier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
